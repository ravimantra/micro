# Dynamic Remote Loading - Configuration Guide

## 🎯 Overview

The Shell App now supports **dynamic remote loading** at runtime, allowing you to change remote entry points without rebuilding the application.

## 📝 Configuration Methods (Priority Order)

### 1. **Global Window Object** (Highest Priority)
Set configuration via inline `<script>` tag or server injection:

```html
<!-- In shell-app/public/index.html -->
<script>
  window.__MICRO_FRONTEND_CONFIG__ = {
    remotes: {
      profileApp: {
        url: 'http://localhost:3001/remoteEntry.js',
        scope: 'profileApp',
        enabled: true
      },
      marketplaceApp: {
        url: 'http://localhost:3002/remoteEntry.js',
        scope: 'marketplaceApp',
        enabled: true
      }
    }
  };
</script>
```

**Use Case:** Server-side URL injection, A/B testing, feature flags

---

### 2. **Environment Variables**
Set at build time via `.env` file:

```bash
# .env.development
REACT_APP_REMOTES_CONFIG='{"profileApp":{"url":"http://localhost:3001/remoteEntry.js","scope":"profileApp","enabled":true}}'
```

```bash
# .env.production
REACT_APP_REMOTES_CONFIG='{"profileApp":{"url":"https://profile.prod.com/remoteEntry.js","scope":"profileApp","enabled":true}}'
```

**Use Case:** Different environments (dev, staging, prod)

---

### 3. **Remote Manifest Endpoint**
Fetch configuration from a centralized API:

```javascript
// Set manifest URL
window.__MANIFEST_URL__ = 'https://api.example.com/micro-frontends/manifest';

// Or via environment variable
REACT_APP_MANIFEST_URL=https://api.example.com/micro-frontends/manifest
```

**Manifest API Response:**
```json
{
  "remotes": {
    "profileApp": {
      "url": "https://cdn.example.com/profile-v1.2.3/remoteEntry.js",
      "scope": "profileApp",
      "version": "1.2.3",
      "enabled": true
    },
    "marketplaceApp": {
      "url": "https://cdn.example.com/marketplace-v2.0.1/remoteEntry.js",
      "scope": "marketplaceApp",
      "version": "2.0.1",
      "enabled": true
    }
  },
  "lastUpdated": "2024-11-08T10:00:00Z"
}
```

**Use Case:** Centralized version management, canary deployments, gradual rollouts

---

### 4. **Config.json File** (Default Fallback)
Static configuration file served with the app:

```json
// public/config.json
{
  "remotes": {
    "profileApp": {
      "url": "http://localhost:3001/remoteEntry.js",
      "scope": "profileApp",
      "enabled": true
    }
  }
}
```

**Use Case:** Simple deployments, local development

---

## Usage Examples

### Basic Usage
```javascript
import { loadRemoteComponent } from './utils/remoteComponentLoader';

// Load a remote component dynamically
const ProfileCard = loadRemoteComponent('profileApp', './ProfileCard');
const ProductList = loadRemoteComponent('marketplaceApp', './ProductList');
```

### Programmatic Loading
```javascript
import remoteLoader from './utils/remoteLoader';

// Load configuration
const config = await remoteLoader.loadConfig();
console.log('Available remotes:', config);

// Check if remote is available
const isAvailable = await remoteLoader.isRemoteAvailable('profileApp');

// Update remote URL at runtime
remoteLoader.updateRemoteUrl('profileApp', 'http://new-url.com/remoteEntry.js');

// Load specific module
const ProfileCard = await remoteLoader.loadRemoteModule('profileApp', './ProfileCard');
```

---

## 🌍 Environment-Specific Configuration

### Development
```json
{
  "remotes": {
    "profileApp": {
      "url": "http://localhost:3001/remoteEntry.js",
      "scope": "profileApp",
      "enabled": true
    }
  },
  "environment": "development"
}
```

### Staging
```json
{
  "remotes": {
    "profileApp": {
      "url": "https://profile-staging.example.com/remoteEntry.js",
      "scope": "profileApp",
      "enabled": true
    }
  },
  "environment": "staging"
}
```

### Production
```json
{
  "remotes": {
    "profileApp": {
      "url": "https://profile.example.com/remoteEntry.js",
      "scope": "profileApp",
      "enabled": true
    }
  },
  "environment": "production"
}
```

---

## 🎛️ Feature Flags & A/B Testing

### Disable a Remote
```json
{
  "remotes": {
    "profileApp": {
      "url": "http://localhost:3001/remoteEntry.js",
      "scope": "profileApp",
      "enabled": false  // ← Disable this remote
    }
  }
}
```

### Version-Based Routing
```javascript
// Server delivers different config based on user
window.__MICRO_FRONTEND_CONFIG__ = {
  remotes: {
    profileApp: {
      // 50% get v1, 50% get v2
      url: Math.random() > 0.5 
        ? 'https://cdn.com/profile-v1/remoteEntry.js'
        : 'https://cdn.com/profile-v2/remoteEntry.js',
      scope: 'profileApp',
      enabled: true
    }
  }
};
```

---

## 📊 Deployment Strategies

### 1. **Blue-Green Deployment**
```javascript
// Switch all users to new version instantly
{
  "remotes": {
    "profileApp": {
      "url": "https://cdn.com/profile-green/remoteEntry.js", // New version
      "scope": "profileApp",
      "enabled": true
    }
  }
}
```

### 2. **Canary Deployment**
```javascript
// Gradually roll out to users
const isCanaryUser = userId % 100 < 10; // 10% of users

window.__MICRO_FRONTEND_CONFIG__ = {
  remotes: {
    profileApp: {
      url: isCanaryUser
        ? 'https://cdn.com/profile-canary/remoteEntry.js'
        : 'https://cdn.com/profile-stable/remoteEntry.js',
      scope: 'profileApp',
      enabled: true
    }
  }
};
```

### 3. **Multi-Region Deployment**
```javascript
// Load from nearest CDN
const region = getUserRegion(); // 'us', 'eu', 'asia'

window.__MICRO_FRONTEND_CONFIG__ = {
  remotes: {
    profileApp: {
      url: `https://cdn-${region}.example.com/profile/remoteEntry.js`,
      scope: 'profileApp',
      enabled: true
    }
  }
};
```

---

## 🔒 Security Considerations

### CSP (Content Security Policy)
```html
<meta http-equiv="Content-Security-Policy" 
      content="script-src 'self' https://cdn.example.com https://*.cloudfront.net">
```

### Integrity Check (Subresource Integrity)
```json
{
  "remotes": {
    "profileApp": {
      "url": "https://cdn.example.com/profile/remoteEntry.js",
      "integrity": "sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC",
      "scope": "profileApp",
      "enabled": true
    }
  }
}
```

---

## 🐛 Error Handling

The system automatically handles:
- ✅ Failed remote loads (shows error boundary)
- ✅ Network timeouts
- ✅ Missing configuration
- ✅ Disabled remotes

```javascript
// Components automatically fallback to error UI
const ProfileCard = loadRemoteComponent('profileApp', './ProfileCard');
// If fails, shows: "Failed to load remote module" with retry button
```

---

## 📈 Monitoring & Logging

All remote loads are logged to console:
```
📦 Loading config from /config.json
🔄 Loading remote module: profileApp/./ProfileCard from http://localhost:3001/remoteEntry.js
✅ Successfully loaded: profileApp/./ProfileCard
```

Add custom monitoring:
```javascript
remoteLoader.loadRemoteModule('profileApp', './ProfileCard')
  .then(() => {
    analytics.track('remote_load_success', { app: 'profileApp' });
  })
  .catch((error) => {
    analytics.track('remote_load_failure', { app: 'profileApp', error });
  });
```

---

## 🎓 Best Practices

1. **Use manifest endpoint for production** - Centralized control
2. **Version your remotes** - Include version in URL
3. **Enable/disable remotes** - Feature flags for gradual rollout
4. **Monitor loading performance** - Track load times
5. **Cache configuration** - Reduce API calls
6. **Graceful degradation** - Handle missing remotes
7. **Test with different configs** - QA each scenario

---

## 🔄 Migration from Hardcoded

**Before (Hardcoded):**
```javascript
// webpack.config.js
remotes: {
  profileApp: 'profileApp@http://localhost:3001/remoteEntry.js'
}
```

**After (Dynamic):**
```javascript
// webpack.config.js
remotes: {} // Empty!

// Runtime loading
const ProfileCard = loadRemoteComponent('profileApp', './ProfileCard');
```

---

## ✨ Benefits

✅ **No rebuild needed** - Change remotes without redeploying  
✅ **Environment-specific URLs** - Different URLs per environment  
✅ **A/B testing** - Test different versions  
✅ **Feature flags** - Enable/disable remotes  
✅ **Canary deployments** - Gradual rollouts  
✅ **Multi-region support** - Load from nearest CDN  
✅ **Version management** - Centralized version control  
✅ **Emergency rollback** - Switch versions instantly  

---

Your micro frontend architecture is now production-ready! 🚀

