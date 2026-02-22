'use client';

import React, { useRef } from 'react';
import { useChartLogic } from './useChartLogic';

export default function TradingChart() {
    const containerRef = useRef<HTMLDivElement>(null);

    // Hook attaches chart to the container
    useChartLogic(containerRef.current);

    return (
        <div
            ref={containerRef}
            className="w-full h-full min-h-[400px] border border-gray-700 bg-[#131722] rounded-lg shadow-inner"
        />
    );
}
