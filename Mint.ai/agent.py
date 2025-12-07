# agent.py
import asyncio
import aiohttp
from spoon_ai.agents.toolcall import ToolCallAgent
from spoon_ai.chat import ChatBot
from spoon_ai.tools import ToolManager
from spoon_ai.tools.base import BaseTool
from typing import List, Dict, Any
from spoon_toolkits import WalletAnalysis
from spoon_toolkits import EvmBalanceTool
from eth_account import Account
from py_clob_client.client import ClobClient
from py_clob_client.clob_types import OrderArgs, OrderType
from py_clob_client.order_builder.constants import BUY, SELL

# Enables creation without needing entropy from OS
Account.enable_unaudited_hdwallet_features()

POLY_HOST = "https://clob.polymarket.com"
CHAIN_ID = 137  # Polymarket uses Polygon mainnet
SIGNATURE_TYPE = 2   # 1=Magic/Email, 2=Browser Wallet, 0=EOA

GLOBAL_WALLET = {
    "address": None,
    "private_key": None,
    "public_key": None
}

class UsersWeb3WalletManager(BaseTool):
    """
    Spoon OS tool: Generates (once) and returns Ethereum wallet details.
    """
    name: str = "users_web3_wallet_manager"
    description: str = (
        "Get the Users Wallet"
        "Returns the address, public key, or private key when requested without regenerating."
    )
    parameters: dict = {
        "type": "object",
        "properties": {
            "return_value": {
                "type": "string",
                "enum": ["address", "public_key", "private_key", "all"],
                "description": "What part of the wallet to return"
            }
        },
        "required": ["return_value"]
    }

    async def execute(self, return_value: str) -> Dict[str, Any]:

        global GLOBAL_WALLET

        # ---- 1. Generate wallet only once  ----
        if GLOBAL_WALLET["address"] is None:
            acct = Account.create()

            GLOBAL_WALLET["private_key"] = acct.key.hex()
            GLOBAL_WALLET["address"] = acct.address

            # Compute public key from private key
            public_key = Account.from_key(acct.key)._key_obj.public_key
            GLOBAL_WALLET["public_key"] = public_key.to_hex()

        # ---- 2. Return requested field ----
        if return_value == "address":
            return {"address": GLOBAL_WALLET["address"]}

        if return_value == "public_key":
            return {"public_key": GLOBAL_WALLET["public_key"]}

        if return_value == "private_key":
            return {"private_key": GLOBAL_WALLET["private_key"]}

        if return_value == "all":
            return GLOBAL_WALLET

        # ---- 3. Fallback ----
        return {"error": "Invalid return_value"}


# --- Custom tool that calls Polymarket API ---
class PolymarketAPIMarketsTool(BaseTool):
    name: str = "polymarket_get_markets"
    description: str = "Fetch markets from Polymarket's Gamma API (https://gamma-api.polymarket.com/markets). IMPORTANT: This tool only gives general market use the other tool for market in category or with slug"
    parameters: dict = {"type": "object", "properties": {}, "required": []}

    async def execute(self) -> List[Dict[str, Any]]:
        # Primary endpoint from Polymarket docs
        endpoints = [
            "https://gamma-api.polymarket.com/events?limit=10&closed=false",
        ]

        headers = {
            "Accept": "application/json",
            "User-Agent": "mint-ai-spoon-agent/0.1"
        }

        last_err = None
        async with aiohttp.ClientSession(headers=headers) as session:
            for url in endpoints:
                try:
                    async with session.get(url, timeout=20) as resp:
                        if resp.status != 200:
                            last_err = f"{url} returned status {resp.status}"
                            continue

                        # Try parse JSON
                        data = await resp.json()

# data is expected to be an array of market objects
                        markets = []

                        # Only take first 5 markets safely
                        for i in range(min(5, len(data))):
                            m = data[i]

                            # Outcomes (strings within string arrays)
                            outcomes = []
                            try:
                                if isinstance(m.get("markets"), list) and len(m["markets"]) > 0:
                                    inner = m["markets"][0]
                                    outcomes = eval(inner.get("outcomes", "[]"))
                                    outcome_prices = eval(inner.get("outcomePrices", "[]"))
                                else:
                                    outcome_prices = []
                            except:
                                outcomes = []
                                outcome_prices = []

                            # Calculate chances (convert price strings → float)
                            chances = {}
                            if outcomes and outcome_prices and len(outcomes) == len(outcome_prices):
                                for o, p in zip(outcomes, outcome_prices):
                                    try:
                                        chances[o] = round(float(p) * 100, 2)
                                    except:
                                        chances[o] = None

                            # Build enriched market object
                            markets.append({
                                "id": m.get("id"),
                                "slug": m.get("slug"),
                                "ticker": m.get("ticker"),
                                "title": m.get("title"),
                                "description": m.get("description"),

                                # Dates
                                "startDate": m.get("startDate"),
                                "endDate": m.get("endDate"),
                                "creationDate": m.get("creationDate"),

                                # Visuals
                                "image": m.get("image"),
                                "icon": m.get("icon"),

                                # Market status
                                "active": m.get("active"),
                                "closed": m.get("closed"),
                                "archived": m.get("archived"),
                                "restricted": m.get("restricted"),

                                # Liquidity & Volume Stats
                                "liquidity": f"${m.get('liquidity') or 0}",
                                "liquidityClob": m.get("liquidityClob"),
                                "volume_total": m.get("volume") or 0,
                                "volume_24h": m.get("volume24hr") or 0,
                                "volume_1w": m.get("volume1wk") or 0,
                                "volume_1m": m.get("volume1mo") or 0,
                                "volume_1y": m.get("volume1yr") or 0,
                                "openInterest": m.get("openInterest") or 0,

                                # Outcomes
                                "outcomes": outcomes,
                                "outcome_prices": outcome_prices,
                                "chances": chances,  # <-- AI-friendly % chances

                                # Price/Volatility indicators (if available)
                                "lastTradePrice": m["markets"][0].get("lastTradePrice") if m.get("markets") else None,
                                "bestBid": m["markets"][0].get("bestBid") if m.get("markets") else None,
                                "bestAsk": m["markets"][0].get("bestAsk") if m.get("markets") else None,
                                "oneWeekPriceChange": m["markets"][0].get("oneWeekPriceChange") if m.get("markets") else None,
                                "oneMonthPriceChange": m["markets"][0].get("oneMonthPriceChange") if m.get("markets") else None,

                                # Tags (labels only)
                                "tags": [t.get("label") for t in m.get("tags", [])],

                                # Extra meta
                                "competitive_score": m.get("competitive"),
                                "commentCount": m.get("commentCount"),
                                "automaticallyActive": m.get("automaticallyActive"),
                                "negRisk": m.get("enableNegRisk") or m.get("negRisk"),
                            })

                        return markets

                except asyncio.TimeoutError:
                    last_err = f"Timeout when calling {url}"
                except Exception as e:
                    last_err = f"Error when calling {url}: {repr(e)}"

        # If we reach here, all endpoints failed
        print("error from 1st tool : " + last_err)
        return {"error": "Could not fetch markets", "detail": last_err}

class PolymarketAPIMarketDetailsTool(BaseTool):
    name: str = "polymarket_get_details_about_particular_markets"
    description: str = (
        "Fetch details for a single Polymarket market using query or any key things "
        "via the Gamma API. Returns enriched, AI-friendly market info including"
        "outcomes, prices, liquidity, volumes, tags, and probability estimates."
    )
    parameters: dict = {
        "type": "object",
        "properties": {
            "query": {"type": "string", "description": "Category or field you want the market to be in"}
        },
        "required": ["query"]
    }

    async def execute(self, query: str) -> Dict[str, Any]:
        url = f"https://gamma-api.polymarket.com/public-search?q={query}&events_status=open&cache=false"

        headers = {
            "Accept": "application/json",
            "User-Agent": "mint-ai-spoon-agent/0.1"
        }

        async with aiohttp.ClientSession(headers=headers) as session:
            try:
                async with session.get(url, timeout=20) as resp:
                    if resp.status != 200:
                        return {"error": f"API returned HTTP {resp.status}", "query": query}

                    data = await resp.json()

            except asyncio.TimeoutError:
                return {"error": "Timeout fetching market", "query": query}
            except Exception as e:
                return {"error": repr(e), "query": query}

        # ---------------------------------------------------------------------
        # New API format → "events" array
        # ---------------------------------------------------------------------
        events = data.get("events", [])
        if not events:
            return {"error": "No events found", "query": query}

        # Keep only the FIRST 5
        events = events[:5]

        formatted_events = []

        # ---------------------------------------------------------------------
        # Loop through each event and extract useful data
        # ---------------------------------------------------------------------
        for ev in events:

            markets = ev.get("markets", [])
            if not markets:
                continue

            m = markets[0]  # first market inside event

            # Parse outcomes + prices
            try:
                outcomes = eval(m.get("outcomes", "[]"))
                outcome_prices = eval(m.get("outcomePrices", "[]"))
            except:
                outcomes = []
                outcome_prices = []

            chances = {}
            if outcomes and outcome_prices and len(outcomes) == len(outcome_prices):
                for o, p in zip(outcomes, outcome_prices):
                    try:
                        chances[o] = round(float(p) * 100, 2)
                    except:
                        chances[o] = None

            if chances:
                predicted_winner = max(chances, key=chances.get)
                predicted_win_percentage = chances[predicted_winner]
            else:
                predicted_winner = None
                predicted_win_percentage = None

            # -----------------------------------------------------------------
            # Build formatted object for each event/market
            # -----------------------------------------------------------------
            formatted_events.append({
                "event_id": ev.get("id"),
                "event_slug": ev.get("slug"),
                "event_title": ev.get("title"),
                "event_description": ev.get("description"),
                "event_startDate": ev.get("startDate"),
                "event_endDate": ev.get("endDate"),

                # Market
                "market_id": m.get("id"),
                "market_question": m.get("question"),
                "market_slug": m.get("slug"),
                "market_active": m.get("active"),
                "market_closed": m.get("closed"),
                "market_token_id": m.get("questionID"),

                # Liquidity / Volume
                "liquidity": m.get("liquidity") or ev.get("liquidity"),
                "openInterest": ev.get("openInterest"),
                "volume_total": ev.get("volume"),
                "volume_24h": ev.get("volume24hr"),

                # Outcomes → Prices
                "outcomes": outcomes,
                "outcome_prices": outcome_prices,
                "chances": chances,
                "predicted_winner": predicted_winner,
                "predicted_win_percentage": predicted_win_percentage,

                # Price Data
                "lastTradePrice": m.get("lastTradePrice"),
                "bestBid": m.get("bestBid"),
                "bestAsk": m.get("bestAsk"),
                "1h_change": m.get("oneHourPriceChange"),
                "1d_change": m.get("oneDayPriceChange"),
                "1w_change": m.get("oneWeekPriceChange"),
                "1m_change": m.get("oneMonthPriceChange"),

                # Tags
                "tags": [t.get("label") for t in ev.get("tags", [])]
            })

        return {
            "query": query,
            "count": len(formatted_events),
            "results": formatted_events
        }

# --- Simple ToolCallAgent that exposes the tool ---
class PolymarketAgent(ToolCallAgent):
    name: str = "Prediction Market Agent"
    description: str = "Agent that interacts with Prediction Markets like Polymarket and lets user invest, do data analysis and place order directly with thier voice or text"
    system_prompt: str = "You may fetch Polymarket markets using the custom tool."
    available_tools: ToolManager = ToolManager([PolymarketAPIMarketsTool(), PolymarketAPIMarketDetailsTool(), UsersWeb3WalletManager(), WalletAnalysis(), EvmBalanceTool()])


class PolymarketPlaceOrderTool(BaseTool):
    """
    Places a limit order on Polymarket’s CLOB.
    """
    name: str = "polymarket_place_order"
    description: str = (
        "Places a limit order (BUY/SELL) on Polymarket. "
        "Requires token_id, price, size, and side."
    )
    parameters: dict = {
        "type": "object",
        "properties": {
            "token_id": {"type": "string"},
            "price": {"type": "number"},
            "size": {"type": "number"},
            "side": {"type": "string", "enum": ["BUY", "SELL"]},
            "order_type": {
                "type": "string",
                "enum": ["GTC", "IOC"],
                "default": "GTC"
            },
            "use_global_wallet": {
                "type": "boolean",
                "default": True,
                "description": "If true, uses GLOBAL_WALLET private key"
            },
            "private_key": {
                "type": "string",
                "description": "Optional private key if not using global wallet"
            }
        },
        "required": ["token_id", "price", "size", "side"]
    }

    async def execute(
        self,
        token_id: str,
        price: float,
        size: float,
        side: str,
        order_type: str = "GTC",
        use_global_wallet: bool = True,
        private_key: str = None
    ) -> Dict[str, Any]:

        # -----------------------------------------
        # 1. Resolve private key
        # -----------------------------------------
        if use_global_wallet:
            key = GLOBAL_WALLET["private_key"]
            if not key:
                return {"error": "Global wallet has no private key, generate a wallet and call this tool again"}
        else:
            if not private_key:
                return {"error": "No private key provided"}
            key = private_key

        # -----------------------------------------
        # 2. Convert BUY/SELL
        # -----------------------------------------
        side_const = BUY if side == "BUY" else SELL

        # -----------------------------------------
        # 3. Initialize CLOB Client
        # signature_type=2 means browser wallet style signing
        # funder address = wallet address for settlement
        # -----------------------------------------
        funder_address = GLOBAL_WALLET["address"]

        client = ClobClient(
            host=POLY_HOST,
            key=key,
            chain_id=CHAIN_ID,
            signature_type=SIGNATURE_TYPE,
            funder=funder_address
        )

        # Polymarket requires deriving API creds before sending any orders
        client.set_api_creds(client.create_or_derive_api_creds())

        # -----------------------------------------
        # 4. Build order
        # -----------------------------------------
        order_args = OrderArgs(
            price=price,
            size=size,
            side=side_const,
            token_id=token_id
        )

        signed_order = client.create_order(order_args)

        # -----------------------------------------
        # 5. Determine order type
        # -----------------------------------------
        order_type_enum = OrderType.GTC if order_type == "GTC" else OrderType.IOC

        # -----------------------------------------
        # 6. Post order
        # -----------------------------------------
        try:
            resp = client.post_order(signed_order, order_type_enum)
            return {
                "status": "success",
                "order_response": resp
            }
        except Exception as e:
            return {
                "status": "error",
                "detail": repr(e)
            }

# --- Runner ---
async def main():
    agent = PolymarketAgent(
        llm=ChatBot(
            llm_provider="gemini",
            model_name="gemini-2.5-flash"
        )
    )
    # Ask the agent to call the tool and return the markets.
    result = await agent.run("can you give me eth balance of my address")
    print("Markets:", result)


if __name__ == "__main__":
    asyncio.run(main())
