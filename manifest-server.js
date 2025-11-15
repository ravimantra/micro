/**
 * Example Manifest Server
 * Simulates a centralized manifest endpoint for managing micro frontend versions
 * Run with: node manifest-server.js
 */

const http = require('http');
const url = require('url');

const PORT = 4000;

// Simulated manifest data
const manifest = {
  version: '1.0.0',
  lastUpdated: new Date().toISOString(),
  remotes: {
    profileApp: {
      url: 'http://localhost:3001/remoteEntry.js',
      scope: 'profileApp',
      version: '1.0.0',
      enabled: true,
      metadata: {
        description: 'User Profile Management',
        owner: 'Team Profile',
        lastDeployed: '2024-11-08T10:00:00Z'
      }
    },
    marketplaceApp: {
      url: 'http://localhost:3002/remoteEntry.js',
      scope: 'marketplaceApp',
      version: '1.0.0',
      enabled: true,
      metadata: {
        description: 'Product Marketplace',
        owner: 'Team Commerce',
        lastDeployed: '2024-11-08T10:00:00Z'
      }
    }
  }
};

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  
  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }
  
  // Manifest endpoint
  if (parsedUrl.pathname === '/manifest') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(manifest, null, 2));
    return;
  }
  
  // Version-specific endpoint
  if (parsedUrl.pathname.startsWith('/manifest/')) {
    const remoteName = parsedUrl.pathname.split('/')[2];
    if (manifest.remotes[remoteName]) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(manifest.remotes[remoteName], null, 2));
      return;
    }
  }
  
  // Health check
  if (parsedUrl.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }));
    return;
  }
  
  // 404
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(PORT, () => {
  console.log(`
 Manifest Server Running!

Endpoints:
  • Manifest:      http://localhost:${PORT}/manifest
  • Profile App:   http://localhost:${PORT}/manifest/profileApp
  • Marketplace:   http://localhost:${PORT}/manifest/marketplaceApp
  • Health Check:  http://localhost:${PORT}/health

To use with Shell App:
  1. Set window.__MANIFEST_URL__ = 'http://localhost:${PORT}/manifest'
  2. Or set REACT_APP_MANIFEST_URL=http://localhost:${PORT}/manifest
  
Press Ctrl+C to stop
  `);
});

