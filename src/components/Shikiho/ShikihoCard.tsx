'use client';

import React from 'react';

export default function ShikihoCard() {
    return (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 h-full flex flex-col">
            <h3 className="text-lg font-bold text-gray-100 mb-2 border-b border-gray-700 pb-2">
                四季報サマリー (7203 トヨタ自動車)
            </h3>

            <div className="flex-1 overflow-y-auto space-y-4 text-sm text-gray-300">
                <div>
                    <span className="inline-block px-2 py-1 bg-red-900 text-red-100 rounded text-xs font-bold mb-1">
                        【最高益】
                    </span>
                    <p className="leading-relaxed">
                        北米ハイブリッド車が牽引。円安効果も寄与し、営業益は過去最高を大幅更新。次期も電動化投資をこなしつつ高水準を維持。
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 border-t border-gray-700">
                    <div>
                        <div className="text-xs text-gray-400">自己資本比率</div>
                        <div className="text-lg text-gray-100">38.4%</div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-400">ROE</div>
                        <div className="text-lg text-gray-100">14.2%</div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-400">ROA</div>
                        <div className="text-lg text-gray-100">5.5%</div>
                    </div>
                    <div>
                        <div className="text-xs text-gray-400">時価総額</div>
                        <div className="text-lg text-gray-100">58兆円</div>
                    </div>
                </div>
            </div>
        </div>
    );
}
