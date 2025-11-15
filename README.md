# Micro Frontend Architecture with Webpack Module Federation

> **Note**: This repository contains the workspace setup and shared configuration. The actual applications are in separate repositories:
> - [Shell App](https://github.com/ravimantra/shell-app) (Host)
> - [Profile App](https://github.com/ravimantra/profile-app) (Remote)
> - [Marketplace App](https://github.com/ravimantra/marketplace-app) (Remote)

A complete implementation of micro frontend architecture using Webpack 5 Module Federation, featuring independent, deployable, and versionable React applications.

## 🏗️ Architecture Overview

This project demonstrates a production-ready micro frontend setup with:

- **Shell App (Host)** - Port 3000
- **Profile App (Remote)** - Port 3001
- **Marketplace App (Remote)** - Port 3002

## ✨ Features

. Independent development and deployment of each micro frontend  
. Lazy loading of remote modules with React.lazy()  
. **Dynamic remote loading at runtime (no hardcoded URLs!)**  
. **Multiple configuration methods (config.json, manifest API, global object, env vars)**  
. Chunk splitting for optimal performance  
. Shared dependencies (React, React-DOM, React-Router)  
. Error boundaries for graceful failure handling  
. Independent styling for each app  
. Standalone mode - each app can run independently  
. Network request validation via browser DevTools  
. **Production-ready with version management and A/B testing support**  

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## Quick Start

### First Time Setup

```bash
# Clone this workspace repository
git clone https://github.com/ravimantra/micro-frontend-workspace.git micro
cd micro

# Run the setup script to clone and install all apps
npm run setup

# Or manually clone the apps:
git clone https://github.com/ravimantra/shell-app.git
git clone https://github.com/ravimantra/profile-app.git
git clone https://github.com/ravimantra/marketplace-app.git
cd shell-app && npm install && cd ..
cd profile-app && npm install && cd ..
cd marketplace-app && npm install && cd ..
```

### Development

You need to run all three applications simultaneously in separate terminal windows:

**Terminal 1 - Shell App:**
```bash
cd shell-app
npm start
```
Access at: http://localhost:3000

**Terminal 2 - Profile App:**
```bash
cd profile-app
npm start
```
Access at: http://localhost:3001

**Terminal 3 - Marketplace App:**
```bash
cd marketplace-app
npm start
```
Access at: http://localhost:3002

## 🔍 Validating Lazy Loading

1. Open http://localhost:3000 in your browser
2. Open Chrome DevTools (F12) → Network tab
3. Navigate to Profile or Marketplace pages
4. Observe the following:
   - `remoteEntry.js` files being loaded from remote apps
   - Chunk files (e.g., `src_components_*.chunk.js`) being loaded on demand
   - Webpack runtime files being loaded dynamically

### Expected Network Requests

When navigating to Profile page:
```
- http://localhost:3001/remoteEntry.js
- http://localhost:3001/src_components_ProfileCard.chunk.js
- http://localhost:3001/src_components_ProfileSettings.chunk.js
```

When navigating to Marketplace page:
```
- http://localhost:3002/remoteEntry.js
- http://localhost:3002/src_components_ProductList.chunk.js
```

## 📦 Module Federation Configuration

### Shell App (Host) - Dynamic Loading
```javascript
// No hardcoded remotes! Loaded dynamically at runtime
remotes: {}

// Configuration loaded from (in priority order):
// 1. window.__MICRO_FRONTEND_CONFIG__
// 2. process.env.REACT_APP_MANIFEST_URL
// 3. process.env.REACT_APP_REMOTES_CONFIG
// 4. /config.json (default)

Shared:
  - react (singleton, eager)
  - react-dom (singleton, eager)
  - react-router-dom (singleton, eager)
```

**Example config.json:**
```json
{
  "remotes": {
    "profileApp": {
      "url": "http://localhost:3001/remoteEntry.js",
      "scope": "profileApp",
      "enabled": true
    },
    "marketplaceApp": {
      "url": "http://localhost:3002/remoteEntry.js",
      "scope": "marketplaceApp",
      "enabled": true
    }
  }
}
```

### Profile App (Remote)
```javascript
exposes: {
  './ProfileCard': './src/components/ProfileCard.jsx',
  './ProfileSettings': './src/components/ProfileSettings.jsx',
}
```

### Marketplace App (Remote)
```javascript
exposes: {
  './ProductList': './src/components/ProductList.jsx',
  './ProductCard': './src/components/ProductCard.jsx',
}
```

## 🏗️ Project Structure

```
micro/
├── shell-app/           # Host application (Port 3000)
│   ├── public/
│   ├── src/
│   │   ├── components/  # Navigation, ErrorBoundary
│   │   ├── pages/       # Home, ProfilePage, MarketplacePage
│   │   ├── App.jsx
│   │   └── styles.css
│   ├── webpack.config.js
│   └── package.json
│
├── profile-app/         # Remote app for user profiles (Port 3001)
│   ├── public/
│   ├── src/
│   │   ├── components/  # ProfileCard, ProfileSettings
│   │   ├── App.jsx
│   │   └── styles.css
│   ├── webpack.config.js
│   └── package.json
│
├── marketplace-app/     # Remote app for product marketplace (Port 3002)
│   ├── public/
│   ├── src/
│   │   ├── components/  # ProductList, ProductCard
│   │   ├── App.jsx
│   │   └── styles.css
│   ├── webpack.config.js
│   └── package.json
│
└── README.md
```

## . Key Implementation Details

### 1. **Lazy Loading**
Remote components are loaded using React.lazy():
```javascript
const ProfileCard = lazy(() => import('profileApp/ProfileCard'));
```

### 2. **Error Boundaries**
Each remote module is wrapped with an ErrorBoundary to handle loading failures gracefully.

### 3. **Shared Dependencies**
React and React-DOM are configured as singletons to avoid version conflicts:
```javascript
shared: {
  react: { singleton: true, requiredVersion: '^18.2.0' },
  'react-dom': { singleton: true, requiredVersion: '^18.2.0' },
}
```

### 4. **Chunk Splitting**
Webpack is configured to split code into optimal chunks:
```javascript
optimization: {
  splitChunks: {
    chunks: 'async',
    cacheGroups: { ... }
  }
}
```

### 5. **Independent Styling**
Each app has its own CSS that's loaded dynamically with the component.

## 🚢 Deployment Considerations

### Production Build
```bash
# Build all apps
cd shell-app && npm run build
cd ../profile-app && npm run build
cd ../marketplace-app && npm run build
```

### Environment Variables
For production, update the remote URLs in `webpack.config.js`:
```javascript
remotes: {
  profileApp: 'profileApp@https://profile.yourdomain.com/remoteEntry.js',
  marketplaceApp: 'marketplaceApp@https://marketplace.yourdomain.com/remoteEntry.js',
}
```

### Versioning Strategy
Each micro frontend can be versioned independently:
- Update version in `package.json`
- Deploy to separate endpoints
- Shell app can point to specific versions

## 🐛 Troubleshooting

**Issue: Remote module not loading**
- Ensure all three apps are running simultaneously
- Check CORS headers in webpack devServer config
- Verify ports are not blocked by firewall

**Issue: React version mismatch**
- Ensure all apps use the same React version
- Check `singleton: true` in shared config

**Issue: Styles not loading**
- Verify css-loader and style-loader are configured
- Check that CSS files are imported in components

## 📚 Learning Resources

- [Webpack Module Federation Docs](https://webpack.js.org/concepts/module-federation/)
- [Micro Frontends Architecture](https://martinfowler.com/articles/micro-frontends.html)
- **[Dynamic Remote Loading Guide](./DYNAMIC_REMOTES.md)** - Full documentation
- **[Dynamic Remotes Quick Start](./DYNAMIC_REMOTES_QUICK_START.md)** - Quick reference

## . Advanced Features

### Dynamic Remote Loading
This architecture supports **runtime remote resolution** without rebuilding:

```javascript
// Method 1: Global configuration
window.__MICRO_FRONTEND_CONFIG__ = {
  remotes: { ... }
};

// Method 2: Manifest endpoint
window.__MANIFEST_URL__ = 'https://api.example.com/manifest';

// Method 3: Config file (default)
// public/config.json

// Method 4: Environment variables
REACT_APP_MANIFEST_URL=https://api.example.com/manifest
```

**Benefits:**
- . Change URLs without rebuild
- . A/B testing different versions
- . Feature flags (enable/disable remotes)
- . Canary deployments
- . Multi-region support
-  Emergency rollbacks

See [DYNAMIC_REMOTES.md](./DYNAMIC_REMOTES.md) for complete guide.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

MIT License - feel free to use this project for learning and commercial purposes.

