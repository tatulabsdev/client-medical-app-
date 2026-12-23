#!/usr/bin/env bash
# Run from apps/mobile:  bash apply.sh
set -e
echo "→ removing old files that are no longer used"
rm -f src/screens/PurchasesScreen.tsx src/screens/WeakTopicsScreen.tsx
echo "→ installing dependencies"
npm install --no-audit --no-fund
echo "✓ update applied. Now run:  npm run deploy"
