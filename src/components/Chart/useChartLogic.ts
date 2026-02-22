import { useEffect, useRef } from 'react';
import { createChart, IChartApi, ISeriesApi } from 'lightweight-charts';

export function useChartLogic(container: HTMLDivElement | null) {
    const chartRef = useRef<IChartApi | null>(null);
    const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);

    useEffect(() => {
        if (!container) return;

        const chart = createChart(container, {
            layout: {
                background: { color: '#131722' },
                textColor: '#d1d4dc',
            },
            grid: {
                vertLines: { color: '#363c4e' },
                horzLines: { color: '#363c4e' },
            },
            timeScale: {
                timeVisible: true,
                secondsVisible: false,
            },
        });

        const candlestickSeries = chart.addCandlestickSeries({
            upColor: '#26a69a',
            downColor: '#ef5350',
            borderVisible: false,
            wickUpColor: '#26a69a',
            wickDownColor: '#ef5350',
        });

        // Dummy initial data
        candlestickSeries.setData([
            { time: '2026-01-01', open: 120, high: 125, low: 115, close: 122 },
            { time: '2026-01-02', open: 122, high: 128, low: 121, close: 126 },
            { time: '2026-01-03', open: 126, high: 130, low: 125, close: 129 },
        ]);

        chartRef.current = chart;
        seriesRef.current = candlestickSeries;

        const handleResize = () => {
            chart.applyOptions({ width: container.clientWidth, height: container.clientHeight });
        };

        window.addEventListener('resize', handleResize);
        // Initial size
        handleResize();

        return () => {
            window.removeEventListener('resize', handleResize);
            chart.remove();
        };
    }, [container]);

    // Handle WebSocket updates
    useEffect(() => {
        if (!seriesRef.current) return;

        const ws = new WebSocket('ws://localhost:3001');

        ws.onmessage = (event) => {
            const data = JSON.parse(event.data);
            if (data.type === 'PRICE_UPDATE') {
                const time = Math.floor(new Date(data.timestamp).getTime() / 1000) as any;
                // In reality, this would correctly form a candle. 
                // For demonstration, just pushing the latest price as close.
                seriesRef.current?.update({
                    time,
                    open: data.price,
                    high: data.price + 1,
                    low: data.price - 1,
                    close: data.price,
                });
            }
        };

        return () => {
            ws.close();
        };
    }, []);

    return { chartRef, seriesRef };
}
