export function calculateScore({
  sma20,
  sma50,
  rsi,
  atr,
  close,
}: {
  sma20: number | null;
  sma50: number | null;
  rsi: number | null;
  atr: number | null;
  close: number;
}) {
  let score = 0;
  const reasons: string[] = [];

  // 1. トレンド点：最大35点
  if (sma20 && sma50) {
    const trendDiffPercent = Math.abs((sma20 - sma50) / close) * 100;

    if (sma20 > sma50) {
      score += 25;
      reasons.push("短期MAが中期MAを上回る上昇傾向");
    } else if (sma20 < sma50) {
      score += 25;
      reasons.push("短期MAが中期MAを下回る下降傾向");
    }

    if (trendDiffPercent > 0.4) {
      score += 10;
      reasons.push("MAの乖離があり方向感が明確");
    }
  }

  // 2. RSI点：最大25点
  if (rsi) {
    if (rsi >= 45 && rsi <= 65) {
      score += 25;
      reasons.push("RSIがトレンド継続に適した水準");
    } else if (rsi >= 35 && rsi < 45) {
      score += 18;
      reasons.push("RSIが反発・戻りを狙いやすい水準");
    } else if (rsi > 65 && rsi <= 75) {
      score += 10;
      reasons.push("RSIがやや過熱");
    } else if (rsi < 35) {
      score += 8;
      reasons.push("RSIが売られすぎ水準");
    }
  }

  // 3. ATR点：最大25点
  if (atr && close) {
    const atrPercent = (atr / close) * 100;

    if (atrPercent >= 0.4 && atrPercent <= 1.2) {
      score += 25;
      reasons.push("十分な値幅がある");
    } else if (atrPercent > 1.2) {
      score += 15;
      reasons.push("値幅は大きいが荒れやすい");
    } else {
      score += 10;
      reasons.push("値幅がやや小さい");
    }
  }

  // 4. 価格位置：最大15点
  if (sma20 && close) {
    if (close > sma20) {
      score += 15;
      reasons.push("終値が短期MAを上回る");
    } else {
      score += 8;
      reasons.push("終値が短期MAを下回る");
    }
  }

  return {
    score: Math.min(Math.round(score), 100),
    reasons,
  };
}