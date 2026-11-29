const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();

// CHANGE THIS to whatever blocked website you want your proxy to load
const TARGET_URL = 'https://google.com'; 

app.use('/', createProxyMiddleware({
    target: TARGET_URL,
    changeOrigin: true,
    secure: false,
    ws: true // Enables WebSockets (good for modern web apps/games)
}));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Proxy running on port ${PORT}`);
});
