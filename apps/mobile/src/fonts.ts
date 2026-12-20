// All fonts are bundled locally (assets/fonts) so they work on any host,
// including Surge, which ignores node_modules folders.
export const appFonts = {
  Poppins_500Medium: require('../assets/fonts/Poppins_500Medium.ttf'),
  Poppins_600SemiBold: require('../assets/fonts/Poppins_600SemiBold.ttf'),
  Poppins_700Bold: require('../assets/fonts/Poppins_700Bold.ttf'),
  Poppins_800ExtraBold: require('../assets/fonts/Poppins_800ExtraBold.ttf'),
  Inter_400Regular: require('../assets/fonts/Inter_400Regular.ttf'),
  Inter_500Medium: require('../assets/fonts/Inter_500Medium.ttf'),
  Inter_600SemiBold: require('../assets/fonts/Inter_600SemiBold.ttf'),
  Inter_700Bold: require('../assets/fonts/Inter_700Bold.ttf'),
  // @expo/vector-icons looks for this exact family name
  ionicons: require('../assets/fonts/Ionicons.ttf'),
} as const;
