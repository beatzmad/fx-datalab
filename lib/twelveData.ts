const API_KEY = process.env.TWELVE_DATA_API_KEY;

export type Candle = {
  datetime: string;
  open: string;
  high: string;
  low: string;
  close: string;
};

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getDailyCandles(symbol = "GBP/JPY") {
  if (!API_KEY) {
    throw new Error("TWELVE_DATA_API_KEY is not set");
  }

  const url = new URL("https://api.twelvedata.com/time_series");
  url.searchParams.set("symbol", symbol);
  url.searchParams.set("interval", "1day");
  url.searchParams.set("outputsize", "100");
  url.searchParams.set("apikey", API_KEY);

  const res = await fetch(url.toString(), {
    next: { revalidate: 86400 }, // ← 1日キャッシュ
  });

  if (!res.ok) {
    throw new Error(`Twelve Data API error: ${res.status}`);
  }

  const data = await res.json();

  if (data.status === "error") {
    throw new Error(data.message || "Twelve Data returned error");
  }

  return data.values as Candle[];
}

export async function getLatestDailyData(symbols: string[]) {
  const results = await Promise.all(
    symbols.map(async (symbol) => {
      const candles = await getDailyCandles(symbol);
      const latest = candles[0];

      return {
        symbol,
        latest,
        candles,
      };
    })
  );

  return results;
}