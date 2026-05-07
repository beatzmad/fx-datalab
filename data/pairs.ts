export type PairData = {
  symbol: string;
  name: string;
  score: number;
  direction: "buy" | "sell" | "range";
  market: "uptrend" | "downtrend" | "range";
  rsi: number;
  atr: number;
  ma20: number;
  ma50: number;
  strengthBase: number;
  strengthQuote: number;
  scalpingScore: number;
  daytradeScore: number;
  swingScore: number;
  reason: string;
};

export const pairs: PairData[] = [
  {
    symbol: "usdjpy",
    name: "USD/JPY",
    score: 86,
    direction: "buy",
    market: "uptrend",
    rsi: 62,
    atr: 0.82,
    ma20: 156.2,
    ma50: 154.8,
    strengthBase: 78,
    strengthQuote: 42,
    scalpingScore: 82,
    daytradeScore: 88,
    swingScore: 80,
    reason: "ドルが円より強く、短期・中期ともに上昇トレンドが継続しています。",
  },
  {
    symbol: "eurusd",
    name: "EUR/USD",
    score: 74,
    direction: "sell",
    market: "downtrend",
    rsi: 44,
    atr: 0.0068,
    ma20: 1.082,
    ma50: 1.091,
    strengthBase: 55,
    strengthQuote: 72,
    scalpingScore: 76,
    daytradeScore: 72,
    swingScore: 68,
    reason: "ユーロよりドルが優勢で、戻り売りが意識されやすい環境です。",
  },
  {
    symbol: "gbpjpy",
    name: "GBP/JPY",
    score: 81,
    direction: "buy",
    market: "uptrend",
    rsi: 68,
    atr: 1.28,
    ma20: 198.4,
    ma50: 195.7,
    strengthBase: 74,
    strengthQuote: 42,
    scalpingScore: 78,
    daytradeScore: 84,
    swingScore: 83,
    reason: "ポンドが強く、円が弱いため、値幅を狙いやすい通貨ペアです。",
  },
  {
    symbol: "audnzd",
    name: "AUD/NZD",
    score: 69,
    direction: "range",
    market: "range",
    rsi: 51,
    atr: 0.0042,
    ma20: 1.089,
    ma50: 1.087,
    strengthBase: 58,
    strengthQuote: 56,
    scalpingScore: 70,
    daytradeScore: 66,
    swingScore: 62,
    reason: "豪ドルとNZドルの強弱差が小さく、レンジ向きの環境です。",
  },
];