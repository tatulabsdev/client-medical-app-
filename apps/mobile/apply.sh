#!/usr/bin/env bash
# Run from apps/mobile:  bash apply.sh
set -e
echo "→ copying fonts into assets/fonts"
mkdir -p assets/fonts
P=node_modules/@expo-google-fonts
[ -d "$P/poppins" ] || npm install --no-audit --no-fund
cp $P/poppins/500Medium/Poppins_500Medium.ttf $P/poppins/600SemiBold/Poppins_600SemiBold.ttf $P/poppins/700Bold/Poppins_700Bold.ttf $P/poppins/800ExtraBold/Poppins_800ExtraBold.ttf assets/fonts/
cp $P/inter/400Regular/Inter_400Regular.ttf $P/inter/500Medium/Inter_500Medium.ttf $P/inter/600SemiBold/Inter_600SemiBold.ttf $P/inter/700Bold/Inter_700Bold.ttf assets/fonts/
echo "→ installing dependencies"
npm install --no-audit --no-fund
rm -f src/components/CategoryTabs.tsx
echo "✓ update applied. Now run:  npm run deploy"
