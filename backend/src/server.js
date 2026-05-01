import express from 'express';
import { ENV } from './lib/env.js';
import cors from 'cors';
import authRoutes from './routes/auth.route.js';
import messageRoutes from './routes/message.route.js';
import cookieParser from 'cookie-parser';
import path from 'path';
import { connectDB } from './lib/db.js';
import { app, server } from "./lib/socket.js";

// Allow self-signed / intercepted certs in development
if (ENV.NODE_ENV !== 'production') {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
}

// Prevent arcjet HTTP2 connection errors from crashing the server
process.on('uncaughtException', (err) => {
    if (err.code === 'ERR_HTTP2_ERROR') return;
    console.error('Uncaught Exception:', err);
    process.exit(1);
});

// Middleware
app.use(
    cors({
        origin: ENV.CLIENT_URL,
        credentials: true,
    })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
app.use(cookieParser());

const PORT = ENV.PORT || 3000;
const __dirname = path.resolve();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/messages', messageRoutes);

// Production frontend build
if (ENV.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/chat-app/dist")));

    app.get("*", (req, res) => {
        res.sendFile(
            path.join(__dirname, "../frontend/chat-app/dist/index.html")
        );
    });
}

// Start server
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    connectDB();
});