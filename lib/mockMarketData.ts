export const mockMarketData = [
  {
    symbol: "USD/JPY",
    latest: {
      datetime: "2026-04-29",
      open: "142.500",
      high: "143.200",
      low: "142.100",
      close: "143.000",
    },
    candles: Array.from({ length: 100 }, (_, i) => {
      const base = 143 - i * 0.08;
      return {
        datetime: `2026-04-${String(29 - (i % 28)).padStart(2, "0")}`,
        open: String(base - 0.2),
        high: String(base + 0.4),
        low: String(base - 0.5),
        close: String(base),
      };
    }),
  },
  {
    symbol: "EUR/USD",
    latest: {
      datetime: "2026-04-29",
      open: "1.0700",
      high: "1.0750",
      low: "1.0660",
      close: "1.0670",
    },
    candles: Array.from({ length: 100 }, (_, i) => {
      const base = 1.067 + i * 0.0006;
      return {
        datetime: `2026-04-${String(29 - (i % 28)).padStart(2, "0")}`,
        open: String(base + 0.001),
        high: String(base + 0.003),
        low: String(base - 0.003),
        close: String(base),
      };
    }),
  },
  {
    symbol: "GBP/JPY",
    latest: {
      datetime: "2026-04-29",
      open: "215.200",
      high: "216.100",
      low: "214.900",
      close: "215.900",
    },
    candles: Array.from({ length: 100 }, (_, i) => {
      const base = 216 - i * 0.12;
      return {
        datetime: `2026-04-${String(29 - (i % 28)).padStart(2, "0")}`,
        open: String(base - 0.3),
        high: String(base + 0.6),
        low: String(base - 0.6),
        close: String(base),
      };
    }),
  },
];