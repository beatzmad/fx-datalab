//import { getLatestDailyData } from "@/lib/twelveData";
import { mockMarketData } from "@/lib/mockMarketData";
import { calculateCurrencyStrength } from "@/lib/currencyStrength";
import Link from "next/link";

import {
  calculateSMA,
  calculateRSI,
  calculateATR,
} from "@/lib/indicators";

import { analyzeEnvironment } from "@/lib/environment";
import { calculateScore } from "@/lib/scoring";

export default function Home() {
  
const marketData = mockMarketData;

const currencyStrength = calculateCurrencyStrength(marketData);

const strongestCurrency = currencyStrength[0];
const weakestCurrency = currencyStrength[currencyStrength.length - 1];

const pairs = marketData
  .map((item) => {
    const closes = item.candles.map((c) => Number(c.close));
    const highs = item.candles.map((c) => Number(c.high));
    const lows = item.candles.map((c) => Number(c.low));

    const latestClose = Number(item.latest.close);

    const sma20 = calculateSMA(closes, 20);
    const sma50 = calculateSMA(closes, 50);
    const rsi = calculateRSI(closes);
    const atr = calculateATR(highs, lows, closes);

    const analysis = analyzeEnvironment({
      sma20,
      sma50,
      rsi,
    });

    const scoring = calculateScore({
      sma20,
      sma50,
      rsi,
      atr,
      close: latestClose,
    });

    const [baseCurrency, quoteCurrency] = item.symbol.split("/");

    const baseStrength =
      currencyStrength.find((c) => c.currency === baseCurrency)?.score ?? 0;

    const quoteStrength =
      currencyStrength.find((c) => c.currency === quoteCurrency)?.score ?? 0;

    const strengthDiff = baseStrength - quoteStrength;

    const strengthBonus = Math.min(Math.abs(strengthDiff) * 10, 15);

    const finalScore = Math.min(
      Math.round(scoring.score + strengthBonus),
      100
    );

    return {
      symbol: item.symbol.replace("/", ""),
      score: finalScore,
      direction: analysis.direction,
      environment: analysis.environment,
      reason: [
        ...scoring.reasons.slice(0, 2),
        `${baseCurrency}:${baseStrength.toFixed(2)} / ${quoteCurrency}:${quoteStrength.toFixed(2)}`,
      ].join(" / "),
      latest: item.latest,
      rsi,
      atr,
      sma20,
      sma50,
      isUp: analysis.direction.includes("↑"),
      isDown: analysis.direction.includes("↓"),
      baseCurrency,
      quoteCurrency,
      baseStrength,
      quoteStrength,
      strengthDiff,
    };
  })
  .sort((a, b) => b.score - a.score);

  return (
    <main className="min-h-screen bg-[#080A0F] text-zinc-100">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <header className="mb-10 border-b border-[#2A2A2A] pb-6">
          <div className="text-sm tracking-[0.35em] text-zinc-400">
            FX DATA PLATFORM
          </div>

          <h1 className="text-4xl font-bold tracking-[0.2em] text-zinc-100">
            FX <span className="text-green-400">DATA</span> LAB
          </h1>

          <p className="mt-3 max-w-2xl text-zinc-400">
            トレード前に必ずチェックするFXデータ分析。感覚ではなく、データで判断する。
          </p>
        </header>

        <section className="mb-8 rounded-2xl border border-zinc-700 bg-[#111827] p-6 shadow-lg">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-semibold">
                今日の勝ちやすい通貨ペアランキング
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Twelve Data / 日足 / 最新データ
              </p>
            </div>

            <Link
              href="/ranking"
              className="text-sm text-zinc-400 hover:text-white"
            >
              ランキングをすべて見る →
            </Link>

            <div className="text-right text-xs text-zinc-400">
              Updated
              <div className="text-zinc-300">
                {marketData[0]?.latest.datetime}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {pairs.map((pair, index) => (
              <div
                key={pair.symbol}
                className="rounded-xl border border-zinc-700 bg-[#161B22] p-6 transition hover:border-zinc-400"
>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-zinc-400">
                      RANK #{index + 1}
                    </div>

                    <h3 className="mt-1 text-2xl font-bold tracking-wide">
                      {pair.symbol}
                    </h3>

                    <p
                      className={`mt-2 text-sm font-semibold ${
                        pair.isUp
                          ? "text-green-400"
                          : pair.isDown
                            ? "text-red-400"
                            : "text-zinc-300"
                      }`}
                    >
                      {pair.direction}
                    </p>

                  </div>

                  <div className="text-right">
                    <div className="text-xs text-zinc-400">SCORE</div>
                    <div className="text-4xl font-bold text-zinc-100">
                      {pair.score}
                    </div>
                    <div className="text-xs text-zinc-400">/ 100</div>
                  </div>
                </div>

                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  <div className="rounded-lg border border-zinc-700 bg-[#0B1220] p-4">
                    <div className="text-xs text-zinc-400">環境認識</div>
                    <div className="mt-1 text-sm text-zinc-200">
                      {pair.environment}
                    </div>
                  </div>

                  <div className="rounded-lg border border-zinc-700 bg-[#0B1220] p-4">
                    <div className="text-xs text-zinc-400">判断理由</div>
                    <div className="mt-1 text-sm text-zinc-200">
                      {pair.reason}
                    </div>
                  </div>

                  <div className="rounded-lg border border-zinc-700 bg-[#0B1220] p-4">
                    <div className="text-xs text-zinc-400">最新終値</div>
                    <div className="mt-1 text-sm text-zinc-200">
                      {pair.latest.close}
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2 text-xs text-zinc-400 md:grid-cols-4">
                  <div>始値：{pair.latest.open}</div>
                  <div>高値：{pair.latest.high}</div>
                  <div>安値：{pair.latest.low}</div>
                  <div>終値：{pair.latest.close}</div>
                  <div>RSI：{pair.rsi?.toFixed(1) ?? "-"}</div>
                  <div>ATR：{pair.atr?.toFixed(3) ?? "-"}</div>
                  <div>MA20：{pair.sma20?.toFixed(3) ?? "-"}</div>
                  <div>MA50：{pair.sma50?.toFixed(3) ?? "-"}</div>
                </div>

                <Link
                  href={`/pairs/${pair.symbol.toLowerCase()}`}
                  className="mt-5 inline-block rounded-lg border border-zinc-600 px-4 py-2 text-sm text-zinc-200 hover:border-green-400 hover:text-green-400"
                >
                詳細を見る
              </Link>
              </div>
              
            ))}
            
          </div>
        </section>

        <section className="mb-8 rounded-2xl border border-zinc-700 bg-[#111827] p-6 shadow-lg">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-semibold">本日の通貨強弱</h2>
              <p className="mt-1 text-sm text-zinc-400">
                各通貨ペアの日足変化率から簡易算出
              </p>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            <div className="rounded-xl border border-zinc-700 bg-[#161B22] p-4">
              <div className="text-xs text-zinc-400">最も強い通貨</div>
              <div className="mt-2 text-2xl font-bold text-green-400">
                {strongestCurrency?.currency ?? "-"}
              </div>
              <div className="mt-1 text-sm text-zinc-300">
                Score：{strongestCurrency?.score.toFixed(2) ?? "-"}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-700 bg-[#161B22] p-4">
              <div className="text-xs text-zinc-400">最も弱い通貨</div>
              <div className="mt-2 text-2xl font-bold text-red-400">
                {weakestCurrency?.currency ?? "-"}
              </div>
              <div className="mt-1 text-sm text-zinc-300">
                Score：{weakestCurrency?.score.toFixed(2) ?? "-"}
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2 text-sm md:grid-cols-4">
            {currencyStrength.map((item) => (
              <div
                key={item.currency}
                className="rounded-lg border border-zinc-700 bg-[#0B1220] p-3"
              >
                <div className="font-semibold text-zinc-100">{item.currency}</div>
                <div
                  className={
                    item.score >= 0 ? "text-green-400" : "text-red-400"
                  }
                >
                  {item.score.toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#2A2A2A] bg-[#0D0D0D] p-5">
          <h2 className="text-lg font-semibold">FX DATA LABとは</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-zinc-400">
            FX DATA LABは、通貨ペアごとの価格データ・ボラティリティ・トレンド・環境認識をもとに、
            トレード前の判断材料を整理するデータ分析プラットフォームです。
          </p>
        </section>
      </div>
    
    <footer className="mt-16 border-t border-zinc-800 pt-8 text-xs text-zinc-500">
      <p>
        当サイトの情報は、情報提供を目的としたものであり、
        特定の金融商品の売買を推奨するものではありません。
      </p>

      <p className="mt-2">
        投資判断はご自身の責任で行ってください。
      </p>

      <p className="mt-4 text-zinc-600">
        © 2026 FX DATA LAB
      </p>
    </footer>

    </main>
  );
}