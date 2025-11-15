# 🚀 Quick Start Guide

## Starting the Applications

You have three options to run all micro frontend applications:

### Option 1: Automated Script (macOS)
```bash
./start-all.sh
```
This will open 3 terminal tabs and start all applications automatically.

### Option 2: Manual Start (Recommended for Development)
Open 3 separate terminal windows/tabs and run:

**Terminal 1:**
```bash
cd shell-app
npm start
```

**Terminal 2:**
```bash
cd profile-app
npm start
```

**Terminal 3:**
```bash
cd marketplace-app
npm start
```

### Option 3: Using tmux (Linux/macOS)
```bash
# Start all in tmux session
tmux new-session -d -s microfrontend 'cd shell-app && npm start'
tmux split-window -h 'cd profile-app && npm start'
tmux split-window -v 'cd marketplace-app && npm start'
tmux attach-session -t microfrontend
```

## Accessing the Applications

Once all three apps are running:

- **Shell App (Host)**: http://localhost:3000 ← Start here!
- **Profile App**: http://localhost:3001 (can run standalone)
- **Marketplace App**: http://localhost:3002 (can run standalone)

## Testing Lazy Loading

1. Navigate to http://localhost:3000
2. Open Chrome DevTools (F12)
3. Go to the **Network** tab
4. Click **Profile** in the navigation
5. Watch for these network requests:
   - `remoteEntry.js` from port 3001
   - Chunk files with component code
6. Click **Marketplace** and observe similar behavior

## Stopping the Applications

- **If using start-all.sh**: Close the Terminal tabs
- **If manual**: Press `Ctrl+C` in each terminal
- **If using tmux**: `tmux kill-session -t microfrontend`

## Build for Production

```bash
cd shell-app && npm run build
cd ../profile-app && npm run build
cd ../marketplace-app && npm run build
```

## Need Help?

See the main `README.md` for detailed documentation and troubleshooting.

