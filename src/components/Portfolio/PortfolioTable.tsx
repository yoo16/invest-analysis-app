'use client';

import React from 'react';

const mockPortfolio = [
    { symbol: '7203', name: 'トヨタ自動車', quantity: 1000, avgPrice: 1800, currentPrice: 2500 },
    { symbol: '8306', name: '三菱UFJ', quantity: 3000, avgPrice: 800, currentPrice: 1500 },
    { symbol: '9984', name: 'ソフトバンクG', quantity: 500, avgPrice: 6500, currentPrice: 8500 },
    { symbol: '6758', name: 'ソニーG', quantity: 800, avgPrice: 13000, currentPrice: 12500 },
];

export default function PortfolioTable() {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 h-full flex flex-col overflow-hidden">
            <h3 className="text-lg font-bold text-gray-100 mb-4 border-b border-gray-700 pb-2">
                保有銘柄 (ポートフォリオ)
            </h3>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-300">
                    <thead className="text-xs text-gray-400 uppercase bg-gray-700/50">
                        <tr>
                            <th className="px-4 py-2">銘柄</th>
                            <th className="px-4 py-2 text-right">保有数</th>
                            <th className="px-4 py-2 text-right">取得単価</th>
                            <th className="px-4 py-2 text-right">現在値</th>
                            <th className="px-4 py-2 text-right">評価損益</th>
                        </tr>
                    </thead>
                    <tbody>
                        {mockPortfolio.map((item) => {
                            const profit = (item.currentPrice - item.avgPrice) * item.quantity;
                            const profitRate = ((item.currentPrice / item.avgPrice) - 1) * 100;
                            const isPositive = profit >= 0;

                            return (
                                <tr key={item.symbol} className="border-b border-gray-700 hover:bg-gray-750">
                                    <td className="px-4 py-3 font-medium">
                                        <div className="flex flex-col">
                                            <span className="text-gray-100">{item.name}</span>
                                            <span className="text-xs text-gray-500">{item.symbol}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-3 text-right">{item.quantity.toLocaleString()}</td>
                                    <td className="px-4 py-3 text-right">¥{item.avgPrice.toLocaleString()}</td>
                                    <td className="px-4 py-3 text-right text-gray-100 font-semibold">¥{item.currentPrice.toLocaleString()}</td>
                                    <td className={`px-4 py-3 text-right font-semibold ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                                        {isPositive ? '+' : ''}{profit.toLocaleString()}
                                        <span className="text-xs ml-1 block">({isPositive ? '+' : ''}{profitRate.toFixed(2)}%)</span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
