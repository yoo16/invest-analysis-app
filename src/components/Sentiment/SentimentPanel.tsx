'use client';

import React from 'react';

export default function SentimentPanel() {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 h-full flex flex-col">
            <h3 className="text-lg font-bold text-gray-100 mb-4 border-b border-gray-700 pb-2">
                LLM 感情分析スコア
            </h3>

            <div className="flex-1 space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-900/50 rounded border border-gray-700">
                    <span className="text-sm font-medium text-gray-300">総合センチメント</span>
                    <span className="px-2 py-1 bg-green-900/40 text-green-400 font-bold rounded text-sm">
                        Bullish (78%)
                    </span>
                </div>

                <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-gray-400">最新関連ニュース</h4>
                    <ul className="space-y-2 text-sm">
                        <li className="flex gap-2">
                            <span className="text-green-500 mt-0.5">↑</span>
                            <p className="text-gray-300">北米でのハイブリッドモデル販売が好調。年間目標を上方修正。</p>
                        </li>
                        <li className="flex gap-2">
                            <span className="text-yellow-500 mt-0.5">→</span>
                            <p className="text-gray-300">次世代バッテリーの開発進捗についてのプレスリリースを発表。</p>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
