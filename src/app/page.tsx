import TradingChart from '@/components/Chart/TradingChart';
import PortfolioTable from '@/components/Portfolio/PortfolioTable';
import ShikihoCard from '@/components/Shikiho/ShikihoCard';
import SentimentPanel from '@/components/Sentiment/SentimentPanel';
import { Search } from 'lucide-react';

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-[#131722] text-gray-200">
      {/* Header */}
      <header className="h-14 border-b border-gray-800 flex items-center justify-between px-6 bg-gray-900">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold font-mono tracking-tighter text-blue-400">InvestPro</h1>
          <div className="hidden md:flex text-xs space-x-4 ml-6 font-mono text-gray-400">
            <span className="flex items-center"><span className="text-green-500 mr-2">NIKKEI</span> 39,500.00</span>
            <span className="flex items-center"><span className="text-red-500 mr-2">S&P500</span> 5,100.25</span>
            <span className="flex items-center"><span className="text-green-500 mr-2">USD/JPY</span> 150.45</span>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search symbol (Cmd+K)..."
            className="bg-gray-800 border border-gray-700 text-sm rounded-md pl-9 pr-4 py-1.5 focus:outline-none focus:border-blue-500 w-64"
          />
        </div>
      </header>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 p-4 h-[calc(100vh-3.5rem)]">

        {/* Left/Main Column: Chart & Portfolio */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex-1 min-h-[400px]">
            <TradingChart />
          </div>
          <div className="h-1/3 min-h-[250px]">
            <PortfolioTable />
          </div>
        </div>

        {/* Right Column: Analytics & Shikiho */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="flex-1 min-h-[300px]">
            <ShikihoCard />
          </div>
          <div className="h-1/3 min-h-[200px]">
            <SentimentPanel />
          </div>
        </div>

      </div>
    </main>
  );
}
