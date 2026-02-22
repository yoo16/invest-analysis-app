import { Hono } from 'hono';
import { serve } from '@hono/node-server';
import { WebSocketServer } from 'ws';
import * as http from 'http';
import * as dotenv from 'dotenv';

dotenv.config();

const app = new Hono();

app.get('/api/health', (c) => {
    return c.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/prices/:symbol', (c) => {
    const symbol = c.req.param('symbol');
    // Dummy data for now
    return c.json({ symbol, price: 1500, change: 12.5 });
});

const server = serve({
    fetch: app.fetch,
    port: parseInt(process.env.PORT || '3001'),
});

const wss = new WebSocketServer({ server: server as http.Server });

wss.on('connection', (ws) => {
    console.log('Client connected to WebSocket');

    // Start streaming mock price updates
    const interval = setInterval(() => {
        ws.send(JSON.stringify({
            type: 'PRICE_UPDATE',
            symbol: '7203',
            price: 2500 + Math.random() * 10 - 5,
            timestamp: new Date().toISOString()
        }));
    }, 1000);

    ws.on('message', (message) => {
        console.log(`Received: ${message}`);
    });

    ws.on('close', () => {
        console.log('Client disconnected');
        clearInterval(interval);
    });
});

console.log(`Backend API/WS server running on http://localhost:${process.env.PORT || 3001}`);
