type PairData = {
  symbol: string;
  latest: {
    open: string;
    close: string;
  };
};

export function calculateCurrencyStrength(marketData: PairData[]) {
  const scores: Record<string, number> = {};

  function addScore(currency: string, value: number) {
    scores[currency] = (scores[currency] ?? 0) + value;
  }

  for (const item of marketData) {
    const [base, quote] = item.symbol.split("/");
    const open = Number(item.latest.open);
    const close = Number(item.latest.close);

    if (!base || !quote || !open || !close) continue;

    const changePercent = ((close - open) / open) * 100;

    // base通貨が上がればbase強、quote弱
    addScore(base, changePercent);
    addScore(quote, -changePercent);
  }

  return Object.entries(scores)
    .map(([currency, score]) => ({
      currency,
      score,
    }))
    .sort((a, b) => b.score - a.score);
}