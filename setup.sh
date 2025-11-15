#!/bin/bash

echo "🚀 Setting up Micro Frontend Workspace..."
echo ""

# Clone Shell App
if [ ! -d "shell-app" ]; then
  echo "📦 Cloning Shell App..."
  git clone https://github.com/ravimantra/shell-app.git
  cd shell-app
  npm install
  cd ..
  echo "✅ Shell App ready!"
else
  echo "✅ Shell App already exists"
fi

echo ""

# Clone Profile App
if [ ! -d "profile-app" ]; then
  echo "📦 Cloning Profile App..."
  git clone https://github.com/ravimantra/profile-app.git
  cd profile-app
  npm install
  cd ..
  echo "✅ Profile App ready!"
else
  echo "✅ Profile App already exists"
fi

echo ""

# Clone Marketplace App
if [ ! -d "marketplace-app" ]; then
  echo "📦 Cloning Marketplace App..."
  git clone https://github.com/ravimantra/marketplace-app.git
  cd marketplace-app
  npm install
  cd ..
  echo "✅ Marketplace App ready!"
else
  echo "✅ Marketplace App already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📚 Next steps:"
echo "   npm run dev           - Start all apps"
echo "   npm run start:shell   - Start shell app only"
echo "   npm run start:profile - Start profile app only"
echo "   npm run start:marketplace - Start marketplace app only"
echo ""

