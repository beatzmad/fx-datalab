import Link from "next/link";
import { pairs } from "@/data/pairs";

export const metadata = {
  title: "勝ちやすい通貨ペアランキング | FX DATA LAB",
  description:
    "FX DATA LABの勝ちやすい通貨ペアランキング。スコア、トレンド、RSI、ATR、通貨強弱から取引しやすい通貨ペアを比較できます。",
};

const tabs = [
  { key: "score", label: "総合" },
  { key: "scalpingScore", label: "スキャ" },
  { key: "daytradeScore", label: "デイトレ" },
  { key: "swingScore", label: "スイング" },
] as const;

export default function RankingPage() {
  const sortedPairs = [...pairs].sort((a, b) => b.score - a.score);

  return (
    <main className="min-h-screen bg-[#080A0F] text-zinc-100 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="text-sm text-zinc-500 mb-2">FX DATA LAB</p>
          <h1 className="text-3xl font-bold tracking-tight">
            勝ちやすい通貨ペアランキング
          </h1>
          <p className="mt-3 text-zinc-400 max-w-2xl">
            通貨強弱、トレンド、RSI、ATR、移動平均線をもとに、
            現在取引しやすい通貨ペアをスコア化しています。
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <div
              key={tab.key}
              className="rounded-full border border-zinc-800 bg-[#111827] px-4 py-2 text-sm text-zinc-300"
            >
              {tab.label}
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111827]">
          <div className="grid grid-cols-12 border-b border-zinc-800 px-5 py-3 text-xs text-zinc-500">
            <div className="col-span-1">Rank</div>
            <div className="col-span-2">Pair</div>
            <div className="col-span-2">Score</div>
            <div className="col-span-2">Direction</div>
            <div className="col-span-2">Market</div>
            <div className="col-span-1">RSI</div>
            <div className="col-span-1">ATR</div>
            <div className="col-span-1"></div>
          </div>

          {sortedPairs.map((pair, index) => (
            <div
              key={pair.symbol}
              className="grid grid-cols-12 items-center border-b border-zinc-800 px-5 py-4 last:border-b-0 hover:bg-[#161B22]"
            >
              <div className="col-span-1 text-zinc-400">#{index + 1}</div>

              <div className="col-span-2">
                <div className="font-semibold">{pair.name}</div>
                <div className="text-xs text-zinc-500">
                  {pair.symbol.toUpperCase()}
                </div>
              </div>

              <div className="col-span-2">
                <span className="text-xl font-bold text-green-400">
                  {pair.score}
                </span>
                <span className="ml-1 text-xs text-zinc-500">/100</span>
              </div>

              <div className="col-span-2">
                <span
                  className={
                    pair.direction === "buy"
                      ? "text-green-400"
                      : pair.direction === "sell"
                      ? "text-red-400"
                      : "text-zinc-400"
                  }
                >
                  {pair.direction === "buy"
                    ? "買い優勢"
                    : pair.direction === "sell"
                    ? "売り優勢"
                    : "様子見"}
                </span>
              </div>

              <div className="col-span-2 text-zinc-300">
                {pair.market === "uptrend"
                  ? "上昇トレンド"
                  : pair.market === "downtrend"
                  ? "下降トレンド"
                  : "レンジ"}
              </div>

              <div className="col-span-1 text-zinc-300">{pair.rsi}</div>
              <div className="col-span-1 text-zinc-300">{pair.atr}</div>

              <div className="col-span-1 text-right">
                <Link
                  href={`/pairs/${pair.symbol}`}
                  className="text-sm text-zinc-300 hover:text-white"
                >
                  詳細
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-zinc-800 bg-[#111827] p-6">
          <h2 className="mb-3 text-xl font-semibold">ランキングの見方</h2>
          <p className="text-sm leading-7 text-zinc-400">
            スコアが高い通貨ペアほど、トレンド方向・通貨強弱・ボラティリティの条件が揃っており、
            取引前に優先して確認したい通貨ペアです。ただし、売買を保証するものではなく、
            エントリー前には必ずチャート、経済指標、サポート・レジスタンスを確認してください。
          </p>
        </div>
      </div>
    </main>
  );
}