import { T, Num, Currency, DateTime } from "gt-next";
import { getGT } from "gt-next/server";
import { LocaleSelector } from "gt-next";

type Stock = {
  ticker: string;
  name: string;
  shares: number;
  avgCost: number;
  currentPrice: number;
  marketCap: number;
  tradeDate: Date;
};

const stocks: Stock[] = [
  { ticker: "AAPL", name: "Apple Inc.", shares: 50, avgCost: 142.5, currentPrice: 178.72, marketCap: 2_780_000_000_000, tradeDate: new Date("2024-03-15") },
  { ticker: "MSFT", name: "Microsoft Corp.", shares: 30, avgCost: 310.0, currentPrice: 415.6, marketCap: 3_090_000_000_000, tradeDate: new Date("2024-01-22") },
  { ticker: "GOOGL", name: "Alphabet Inc.", shares: 25, avgCost: 131.25, currentPrice: 174.48, marketCap: 2_150_000_000_000, tradeDate: new Date("2024-06-10") },
  { ticker: "AMZN", name: "Amazon.com Inc.", shares: 40, avgCost: 145.0, currentPrice: 186.49, marketCap: 1_940_000_000_000, tradeDate: new Date("2023-11-05") },
  { ticker: "TSLA", name: "Tesla Inc.", shares: 20, avgCost: 248.5, currentPrice: 175.21, marketCap: 558_000_000_000, tradeDate: new Date("2024-08-01") },
  { ticker: "NVDA", name: "NVIDIA Corp.", shares: 15, avgCost: 475.0, currentPrice: 878.35, marketCap: 2_160_000_000_000, tradeDate: new Date("2024-04-18") },
];

function getGainLoss(stock: Stock) {
  return (stock.currentPrice - stock.avgCost) * stock.shares;
}

function getGainLossPct(stock: Stock) {
  return ((stock.currentPrice - stock.avgCost) / stock.avgCost) * 100;
}

export default async function Home() {
  const gt = await getGT();

  const totalValue = stocks.reduce((sum, s) => sum + s.currentPrice * s.shares, 0);
  const totalCost = stocks.reduce((sum, s) => sum + s.avgCost * s.shares, 0);
  const totalGainLoss = totalValue - totalCost;
  const totalGainLossPct = ((totalValue - totalCost) / totalCost) * 100;

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-200">
      <header className="border-b border-neutral-800 bg-neutral-950">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href="https://generaltranslation.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-neutral-400 hover:text-neutral-200 transition-colors"
            >
              General Translation
            </a>
            <span className="text-neutral-700">/</span>
            <h1 className="text-sm font-semibold text-neutral-100">
              {gt("Stock Portfolio")}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/gt-examples/stock-portfolio"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-400 hover:text-neutral-200 transition-colors"
              aria-label="View on GitHub"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>
            <LocaleSelector />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-12">
        {/* Disclaimer */}
        <div className="mb-8 rounded-lg border border-neutral-800 bg-neutral-900/50 px-4 py-3">
          <p className="text-xs text-neutral-500">
            <T>
              This is an example application built with General Translation to demonstrate internationalized number, currency, and date formatting. All data is fictional.
            </T>
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
          <T>
            <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-5">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-1">Portfolio Value</p>
              <p className="text-2xl font-semibold text-neutral-100">
                <Currency currency="USD">{totalValue}</Currency>
              </p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-5">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-1">Total Cost Basis</p>
              <p className="text-2xl font-semibold text-neutral-100">
                <Currency currency="USD">{totalCost}</Currency>
              </p>
            </div>
            <div className="rounded-lg border border-neutral-800 bg-neutral-900 p-5">
              <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide mb-1">Total Gain / Loss</p>
              <p className={`text-2xl font-semibold ${totalGainLoss >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                <Currency currency="USD">{totalGainLoss}</Currency>
                <span className="text-sm ml-2">
                  (<Num>{totalGainLossPct}</Num>%)
                </span>
              </p>
            </div>
          </T>
        </div>

        {/* Holdings Table (desktop) */}
        <div className="hidden md:block rounded-lg border border-neutral-800 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-neutral-900 text-neutral-500 text-xs uppercase tracking-wide">
                <T>
                  <th className="text-left px-4 py-3 font-medium">Ticker</th>
                  <th className="text-left px-4 py-3 font-medium">Name</th>
                  <th className="text-right px-4 py-3 font-medium">Shares</th>
                  <th className="text-right px-4 py-3 font-medium">Avg Cost</th>
                  <th className="text-right px-4 py-3 font-medium">Price</th>
                  <th className="text-right px-4 py-3 font-medium">Market Cap</th>
                  <th className="text-right px-4 py-3 font-medium">Gain / Loss</th>
                  <th className="text-right px-4 py-3 font-medium">Trade Date</th>
                </T>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {stocks.map((stock) => {
                const gl = getGainLoss(stock);
                const glPct = getGainLossPct(stock);
                return (
                  <tr key={stock.ticker} className="hover:bg-neutral-900/50 transition-colors">
                    <td className="px-4 py-3 font-mono font-semibold text-neutral-100">{stock.ticker}</td>
                    <td className="px-4 py-3 text-neutral-400">{stock.name}</td>
                    <td className="px-4 py-3 text-right text-neutral-300"><Num>{stock.shares}</Num></td>
                    <td className="px-4 py-3 text-right text-neutral-300"><Currency currency="USD">{stock.avgCost}</Currency></td>
                    <td className="px-4 py-3 text-right text-neutral-100 font-medium"><Currency currency="USD">{stock.currentPrice}</Currency></td>
                    <td className="px-4 py-3 text-right text-neutral-400"><Currency currency="USD" options={{ notation: "compact", maximumFractionDigits: 1 }}>{stock.marketCap}</Currency></td>
                    <td className={`px-4 py-3 text-right font-medium ${gl >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                      <Currency currency="USD">{gl}</Currency>
                      <span className="text-xs ml-1 opacity-75">(<Num options={{ maximumFractionDigits: 1 }}>{glPct}</Num>%)</span>
                    </td>
                    <td className="px-4 py-3 text-right text-neutral-400"><DateTime options={{ dateStyle: "medium" }}>{stock.tradeDate}</DateTime></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Holdings Cards (mobile) */}
        <div className="md:hidden space-y-3">
          {stocks.map((stock) => {
            const gl = getGainLoss(stock);
            const glPct = getGainLossPct(stock);
            return (
              <div key={stock.ticker} className="rounded-lg border border-neutral-800 bg-neutral-900 p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="font-mono font-semibold text-neutral-100">{stock.ticker}</span>
                    <span className="text-neutral-500 text-xs ml-2">{stock.name}</span>
                  </div>
                  <span className={`text-sm font-medium ${gl >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                    <Num options={{ maximumFractionDigits: 1 }}>{glPct}</Num>%
                  </span>
                </div>
                <T>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-neutral-500">Price</p>
                      <p className="text-neutral-200 font-medium"><Currency currency="USD">{stock.currentPrice}</Currency></p>
                    </div>
                    <div>
                      <p className="text-neutral-500">Gain / Loss</p>
                      <p className={`font-medium ${gl >= 0 ? "text-emerald-400" : "text-red-400"}`}><Currency currency="USD">{gl}</Currency></p>
                    </div>
                    <div>
                      <p className="text-neutral-500">Shares</p>
                      <p className="text-neutral-200"><Num>{stock.shares}</Num></p>
                    </div>
                    <div>
                      <p className="text-neutral-500">Trade Date</p>
                      <p className="text-neutral-200"><DateTime options={{ dateStyle: "medium" }}>{stock.tradeDate}</DateTime></p>
                    </div>
                  </div>
                </T>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
