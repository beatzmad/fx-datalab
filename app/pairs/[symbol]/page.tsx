import Link from "next/link";
import { mockMarketData } from "@/lib/mockMarketData";
import { calculateSMA, calculateRSI, calculateATR } from "@/lib/indicators";
import { analyzeEnvironment } from "@/lib/environment";
import { calculateScore } from "@/lib/scoring";

export default function PairDetailPage({
  params,
}: {
  params: { symbol: string };
}) {
  const symbol = params.symbol.toUpperCase();

  const pair = mockMarketData.find(
    (item) => item.symbol.replace("/", "").toUpperCase() === symbol
  );

  if (!pair) {
    return (
      <main className="min-h-screen bg-[#080A0F] text-zinc-100 p-6">
        <p>通貨ペアが見つかりません。</p>
        <Link href="/" className="text-green-400">
          トップへ戻る
        </Link>
      </main>
    );
  }

  const closes = pair.candles.map((c) => Number(c.close));
  const highs = pair.candles.map((c) => Number(c.high));
  const lows = pair.candles.map((c) => Number(c.low));
  const latestClose = Number(pair.latest.close);

  const sma20 = calculateSMA(closes, 20);
  const sma50 = calculateSMA(closes, 50);
  const rsi = calculateRSI(closes);
  const atr = calculateATR(highs, lows, closes);

  const analysis = analyzeEnvironment({ sma20, sma50, rsi });
  const scoring = calculateScore({
    sma20,
    sma50,
    rsi,
    atr,
    close: latestClose,
  });

  return (
    <main className="min-h-screen bg-[#080A0F] text-zinc-100">
      <div className="mx-auto max-w-5xl px-6 py-8">
        <Link href="/" className="text-sm text-zinc-400 hover:text-white">
          ← トップへ戻る
        </Link>

        <section className="mt-6 rounded-2xl border border-zinc-700 bg-[#111827] p-6">
          <div className="text-sm tracking-[0.3em] text-zinc-500">
            PAIR ANALYSIS
          </div>

          <h1 className="mt-3 text-4xl font-bold tracking-wide">
            {symbol}
          </h1>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-zinc-700 bg-[#161B22] p-5">
              <div className="text-xs text-zinc-400">総合スコア</div>
              <div className="mt-2 text-4xl font-bold text-white">
                {scoring.score}
              </div>
              <div className="text-xs text-zinc-500">/ 100</div>
            </div>

            <div className="rounded-xl border border-zinc-700 bg-[#161B22] p-5">
              <div className="text-xs text-zinc-400">方向性</div>
              <div className="mt-2 text-xl font-bold">
                {analysis.direction}
              </div>
            </div>

            <div className="rounded-xl border border-zinc-700 bg-[#161B22] p-5">
              <div className="text-xs text-zinc-400">環境認識</div>
              <div className="mt-2 text-xl font-bold">
                {analysis.environment}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-zinc-700 bg-[#111827] p-6">
          <h2 className="text-xl font-semibold">判断理由</h2>

          <div className="mt-4 space-y-3">
            {scoring.reasons.map((reason) => (
              <div
                key={reason}
                className="rounded-lg border border-zinc-700 bg-[#0B1220] p-4 text-sm text-zinc-200"
              >
                {reason}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-2xl border border-zinc-700 bg-[#111827] p-6">
          <h2 className="text-xl font-semibold">テクニカル指標</h2>

          <div className="mt-4 grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
            <div className="rounded-lg bg-[#0B1220] p-4">
              RSI：{rsi?.toFixed(1) ?? "-"}
            </div>
            <div className="rounded-lg bg-[#0B1220] p-4">
              ATR：{atr?.toFixed(3) ?? "-"}
            </div>
            <div className="rounded-lg bg-[#0B1220] p-4">
              MA20：{sma20?.toFixed(3) ?? "-"}
            </div>
            <div className="rounded-lg bg-[#0B1220] p-4">
              MA50：{sma50?.toFixed(3) ?? "-"}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}