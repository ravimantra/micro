# Example: Using Remote Components from Profile App in Shell App

## 📋 What Was Done

I've added a **live example** to the Shell App's Home page showing how to load and use a component from the Profile App (remote micro-frontend).

## 🎯 Changes Made

### File Modified: `shell-app/src/pages/Home.jsx`

**Added:**
1. Import of `Suspense` from React
2. Import of `loadRemoteComponent` utility
3. Loading of ProfileCard component from profile-app
4. Live rendering of the remote ProfileCard component with loading state

## 💡 Key Concepts Demonstrated

### 1. **Import the Loader**
```javascript
import { loadRemoteComponent } from '../utils/remoteComponentLoader';
```

### 2. **Load the Remote Component**
```javascript
// Load ProfileCard from profile-app (remote)
const ProfileCard = loadRemoteComponent('profileApp', './ProfileCard');
```

**Parameters:**
- `'profileApp'` - The remote app name (defined in config.json)
- `'./ProfileCard'` - The module path (exposed in profile-app's webpack config)

### 3. **Use with Suspense**
```javascript
<Suspense fallback={<div>Loading...</div>}>
  <ProfileCard />
</Suspense>
```

The `Suspense` component handles the loading state while the remote component is being fetched from the profile-app.

## 🚀 How to Test

1. **Start all apps:**
   ```bash
   # Terminal 1 - Shell App
   cd shell-app
   npm start
   
   # Terminal 2 - Profile App
   cd profile-app
   npm start
   ```

2. **Open the app:**
   - Navigate to http://localhost:3000
   - You'll see the Home page with a ProfileCard component loaded from the Profile App!

3. **Watch it in action:**
   - Open Browser DevTools → Network tab
   - Look for `remoteEntry.js` being loaded from `localhost:3001`
   - You'll see the component chunks being fetched dynamically!

## 📦 What's Happening Behind the Scenes

1. Shell app starts and loads the home page
2. When Home.jsx renders, it encounters the `ProfileCard` component
3. `loadRemoteComponent` calls `remoteLoader.loadRemoteModule()`
4. RemoteLoader:
   - Reads config from `/config.json`
   - Finds profile app URL: `http://localhost:3001/remoteEntry.js`
   - Injects script tag to load the remote
   - Initializes shared dependencies (React, React-DOM)
   - Fetches the `./ProfileCard` module
   - Returns the component
5. React's Suspense shows fallback while loading
6. Component renders once loaded!

## 🎨 Available Components from Profile App

Based on profile-app's webpack configuration, you can load:

- ✅ `./ProfileCard` - User profile card component
- ✅ `./ProfileSettings` - Profile settings component

## 🔧 How to Load Other Components

### From Profile App:
```javascript
const ProfileSettings = loadRemoteComponent('profileApp', './ProfileSettings');
```

### From Marketplace App:
```javascript
const ProductList = loadRemoteComponent('marketplaceApp', './ProductList');
const ProductCard = loadRemoteComponent('marketplaceApp', './ProductCard');
```

## 📝 Code Pattern to Follow

```javascript
import React, { Suspense } from 'react';
import { loadRemoteComponent } from '../utils/remoteComponentLoader';

// Step 1: Load remote component
const RemoteComponent = loadRemoteComponent('remoteName', './ModuleName');

// Step 2: Use in your component
const MyComponent = () => {
  return (
    <div>
      <h1>My Component</h1>
      
      {/* Step 3: Wrap with Suspense */}
      <Suspense fallback={<div>Loading remote component...</div>}>
        <RemoteComponent />
      </Suspense>
    </div>
  );
};
```

## 🎉 Benefits

1. **Independence**: Profile app can be updated without rebuilding shell app
2. **Lazy Loading**: Component only loads when needed
3. **Error Handling**: Built-in error boundary for failed loads
4. **Loading States**: Suspense provides smooth loading UX
5. **Runtime Configuration**: URLs can be changed via config.json without rebuild

## 🔍 Troubleshooting

### Component not loading?
1. Check profile-app is running on port 3001
2. Check browser console for errors
3. Verify config.json has correct remote URL
4. Check profile-app's webpack config exposes the component

### "Failed to load remote module" error?
1. Make sure profile-app is running
2. Check CORS headers (already configured in webpack devServer)
3. Verify component name matches exactly (case-sensitive)

## 📚 Related Files

- `shell-app/src/utils/remoteLoader.js` - Core remote loading logic
- `shell-app/src/utils/remoteComponentLoader.js` - React component wrapper
- `shell-app/public/config.json` - Remote configuration
- `profile-app/webpack.config.js` - Exposed modules configuration

