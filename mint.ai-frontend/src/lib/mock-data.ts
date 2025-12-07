import type { Investment } from './types';

export const mockInvestments: Investment[] = [
  {
    id: '1',
    marketName: 'Will ETH be above $4000 on July 1?',
    initialProbability: 0.65,
    currentProbability: 0.72,
    stakeSize: 10,
    pnl: 1.08,
  },
  {
    id: '2',
    marketName: 'Will FED cut rates in Q3 2024?',
    initialProbability: 0.68,
    currentProbability: 0.65,
    stakeSize: 10,
    pnl: -0.44,
  },
  {
    id: '3',
    marketName: 'Global temperature anomaly > 1.5°C in 2024?',
    initialProbability: 0.75,
    currentProbability: 0.81,
    stakeSize: 5,
    pnl: 0.8,
  },
  {
    id: '4',
    marketName: 'Will a Starship successfully land by August?',
    initialProbability: 0.55,
    currentProbability: 0.62,
    stakeSize: 15,
    pnl: 1.58,
  },
  {
    id: '5',
    marketName: 'TSMC to announce 1nm chip production by 2025?',
    initialProbability: 0.61,
    currentProbability: 0.66,
    stakeSize: 10,
    pnl: 0.82,
  },
    {
    id: '6',
    marketName: 'Will AI pass the Turing test in a public demonstration by EOY?',
    initialProbability: 0.48,
    currentProbability: 0.52,
    stakeSize: 20,
    pnl: 1.6,
  },
];

export const portfolioHistory = [
  { date: 'Jan', value: 100 },
  { date: 'Feb', value: 102.5 },
  { date: 'Mar', value: 105.2 },
  { date: 'Apr', value: 103.8 },
  { date: 'May', value: 108.1 },
  { date: 'Jun', value: 110.4 },
];
