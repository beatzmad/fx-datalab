// 移動平均（SMA）
export function calculateSMA(values: number[], period: number) {
  if (values.length < period) return null;

  const slice = values.slice(0, period);
  const sum = slice.reduce((a, b) => a + b, 0);
  return sum / period;
}

// RSI
export function calculateRSI(values: number[], period = 14) {
  if (values.length < period + 1) return null;

  let gains = 0;
  let losses = 0;

  for (let i = 0; i < period; i++) {
    const diff = values[i] - values[i + 1];
    if (diff > 0) gains += diff;
    else losses += Math.abs(diff);
  }

  const avgGain = gains / period;
  const avgLoss = losses / period;

  if (avgLoss === 0) return 100;

  const rs = avgGain / avgLoss;
  return 100 - 100 / (1 + rs);
}

// ATR
export function calculateATR(highs: number[], lows: number[], closes: number[], period = 14) {
  if (highs.length < period + 1) return null;

  const trs = [];

  for (let i = 0; i < period; i++) {
    const high = highs[i];
    const low = lows[i];
    const prevClose = closes[i + 1];

    const tr = Math.max(
      high - low,
      Math.abs(high - prevClose),
      Math.abs(low - prevClose)
    );

    trs.push(tr);
  }

  const sum = trs.reduce((a, b) => a + b, 0);
  return sum / period;
}