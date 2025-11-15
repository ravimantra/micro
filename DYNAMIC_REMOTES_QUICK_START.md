# Dynamic Remote Loading - Quick Reference

## 🎯 What Changed?

**Before:** Remote URLs hardcoded in `webpack.config.js`  
**After:** Remote URLs loaded dynamically at runtime

## 📁 New Files Created

```
shell-app/
├── public/
│   ├── config.json                    # Default configuration (Method 4)
│   └── config.production.json         # Production example
├── src/
│   └── utils/
│       ├── remoteLoader.js            # Core remote loading logic
│       └── remoteComponentLoader.js   # React component wrapper
manifest-server.js                      # Example manifest API server
DYNAMIC_REMOTES.md                      # Full documentation
```

## 🚀 Quick Start

### 1. Using config.json (Default - Easiest)

Already configured! Just start the apps:
```bash
# Terminal 1
cd shell-app && npm start

# Terminal 2
cd profile-app && npm start

# Terminal 3
cd marketplace-app && npm start
```

Visit: http://localhost:3000

---

### 2. Using Global Window Object (Most Flexible)

Edit `shell-app/public/index.html`:
```html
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

---

### 3. Using Manifest Server (Production-Ready)

**Start manifest server:**
```bash
node manifest-server.js
```

**Update index.html:**
```html
<script>
  window.__MANIFEST_URL__ = 'http://localhost:4000/manifest';
</script>
```

---

### 4. Using Environment Variables (Build-Time)

**Create `.env`:**
```bash
REACT_APP_MANIFEST_URL=http://localhost:4000/manifest
```

**Or inline config:**
```bash
REACT_APP_REMOTES_CONFIG='{"profileApp":{"url":"http://localhost:3001/remoteEntry.js","scope":"profileApp","enabled":true}}'
```

---

## 🔄 Configuration Priority

1. **window.__MICRO_FRONTEND_CONFIG__** ← Highest
2. **process.env.REACT_APP_MANIFEST_URL**
3. **process.env.REACT_APP_REMOTES_CONFIG**
4. **/config.json** ← Default fallback

---

## 🎨 Usage in Components

**Old Way (Hardcoded):**
```javascript
// Won't work anymore - removed from webpack.config
import ProfileCard from 'profileApp/ProfileCard';
```

**New Way (Dynamic):**
```javascript
import { loadRemoteComponent } from '../utils/remoteComponentLoader';

const ProfileCard = loadRemoteComponent('profileApp', './ProfileCard');
```

---

## 📊 Testing Different Scenarios

### Test 1: Default (config.json)
```bash
# Nothing to change - already set up
npm start
```

### Test 2: Disable a Remote
Edit `public/config.json`:
```json
{
  "remotes": {
    "profileApp": {
      "enabled": false  // ← Disable
    }
  }
}
```

### Test 3: Change URL at Runtime
```javascript
import remoteLoader from './utils/remoteLoader';

// Update URL without rebuild
remoteLoader.updateRemoteUrl('profileApp', 'http://new-server:3001/remoteEntry.js');
```

### Test 4: A/B Testing
```html
<script>
  // 50% get version A, 50% get version B
  const version = Math.random() > 0.5 ? 'v1' : 'v2';
  window.__MICRO_FRONTEND_CONFIG__ = {
    remotes: {
      profileApp: {
        url: `http://localhost:3001/${version}/remoteEntry.js`,
        scope: 'profileApp',
        enabled: true
      }
    }
  };
</script>
```

---

## 🐛 Troubleshooting

### Issue: "Failed to load remote module"
**Solution:** Check if remote app is running
```bash
# Verify remote is accessible
curl http://localhost:3001/remoteEntry.js
```

### Issue: Config not loading
**Solution:** Check browser console for logs
```
📦 Loading config from /config.json
```

### Issue: Old hardcoded imports still used
**Solution:** Update imports to use `loadRemoteComponent`
```javascript
// Before
import ProfileCard from 'profileApp/ProfileCard';

// After
const ProfileCard = loadRemoteComponent('profileApp', './ProfileCard');
```

---

## ✅ Verification Checklist

- [ ] Remotes load from config.json
- [ ] Can disable a remote via `enabled: false`
- [ ] Can change URL in config without rebuild
- [ ] Error boundary shows on failed load
- [ ] Console shows loading logs
- [ ] Manifest server works (optional)
- [ ] Production config ready

---

## 🎓 Next Steps

1. **Development:** Use `config.json` (already set up)
2. **Staging:** Use manifest server with staging URLs
3. **Production:** Use manifest server with CDN URLs
4. **Monitoring:** Add analytics to track remote loads
5. **Versioning:** Include versions in manifest
6. **Rollback:** Keep old versions available for quick rollback

---

## 📚 Learn More

- **Full Documentation:** See `DYNAMIC_REMOTES.md`
- **Manifest Server:** Run `node manifest-server.js`
- **Config Examples:** See `public/config.json` and `public/config.production.json`

---

Your micro frontend now supports production-ready dynamic remote loading! 🚀

