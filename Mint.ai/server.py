# server.py
import uvicorn
from fastapi import FastAPI, Request
from pydantic import BaseModel
import asyncio
import json

# ---------------------------------------------------------
# IMPORT YOUR EXISTING AGENT + TOOLS EXACTLY AS THEY ARE
# ---------------------------------------------------------
from agent import (
    PolymarketAgent,
    UsersWeb3WalletManager,
    PolymarketAPIMarketsTool,
    PolymarketAPIMarketDetailsTool,
    PolymarketPlaceOrderTool,
    WalletAnalysis,
    EvmBalanceTool,
    ChatBot,
    ToolManager
)

# ---------------------------------------------------------
# Initialize FastAPI
# ---------------------------------------------------------
app = FastAPI(title="Mint.ai Agent Server", version="1.1")

# ---------------------------------------------------------
# X402 Request Schema
# ---------------------------------------------------------
class X402Request(BaseModel):
    session_id: str
    user_message: str
    metadata: dict | None = None

# ---------------------------------------------------------
# Normal chat request schema
# ---------------------------------------------------------
class ChatRequest(BaseModel):
    user_message: str

# ---------------------------------------------------------
# Build the Spoon Agent
# ---------------------------------------------------------
tool_manager = ToolManager([
    PolymarketAPIMarketsTool(),
    PolymarketAPIMarketDetailsTool(),
    PolymarketPlaceOrderTool(),
    UsersWeb3WalletManager(),
    WalletAnalysis(),
    EvmBalanceTool()
])

agent = PolymarketAgent(
    llm=ChatBot(
        llm_provider="gemini",
        model_name="gemini-2.5-flash"
    ),
    available_tools=tool_manager
)

# ---------------------------------------------------------
# X402 Response Wrappers
# ---------------------------------------------------------
def x402_message(session_id: str, message: str, tool_calls=None):
    return {
        "type": "message",
        "session_id": session_id,
        "message": message,
        "tool_calls": tool_calls or []
    }


def x402_error(session_id: str, message: str, details=None):
    return {
        "type": "error",
        "session_id": session_id,
        "message": message,
        "details": details
    }

# ---------------------------------------------------------
# MAIN ENDPOINT — X402
# ---------------------------------------------------------
@app.post("/x402")
async def x402_endpoint(req: X402Request):
    try:
        result = await agent.run(req.user_message)

        # Normal LLM text
        if isinstance(result, str):
            return x402_message(req.session_id, result)

        # Tool Return (dict, list)
        if isinstance(result, (dict, list)):
            formatted = json.dumps(result, indent=2)
            return x402_message(req.session_id, formatted)

        # Unknown type
        return x402_message(req.session_id, str(result))

    except Exception as e:
        return x402_error(req.session_id, "Agent failed", str(e))

# ---------------------------------------------------------
# NORMAL CHAT ROUTE — for quick testing
# ---------------------------------------------------------
@app.post("/chat")
async def chat_endpoint(req: ChatRequest):
    try:
        result = await agent.run(req.user_message)
        return {"response": result}
    except Exception as e:
        return {"error": str(e)}

# ---------------------------------------------------------
# Launch Local Dev Server
# ---------------------------------------------------------
if __name__ == "__main__":
    uvicorn.run("server:app", host="0.0.0.0", port=8000, reload=True)
