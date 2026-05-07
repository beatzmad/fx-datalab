export function analyzeEnvironment({
  sma20,
  sma50,
  rsi,
}: {
  sma20: number | null;
  sma50: number | null;
  rsi: number | null;
}) {
  if (!sma20 || !sma50 || !rsi) {
    return {
      direction: "様子見",
      environment: "データ不足",
    };
  }

  // 上昇トレンド
  if (sma20 > sma50) {
    if (rsi < 65) {
      return {
        direction: "↑ 買い優勢",
        environment: "上昇トレンド（押し目）",
      };
    } else {
      return {
        direction: "↑ 注意",
        environment: "上昇トレンド（過熱）",
      };
    }
  }

  // 下降トレンド
  if (sma20 < sma50) {
    if (rsi > 35) {
      return {
        direction: "↓ 売り優勢",
        environment: "下降トレンド（戻り）",
      };
    } else {
      return {
        direction: "↓ 注意",
        environment: "下降トレンド（売られすぎ）",
      };
    }
  }

  // レンジ
  return {
    direction: "→ 様子見",
    environment: "レンジ",
  };
}