import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import {
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
} from '@expo-google-fonts/poppins';
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from '@expo-google-fonts/inter';

import { HomeScreen } from './src/screens/HomeScreen';
import { SubjectScreen } from './src/screens/SubjectScreen';
import { QuestionDetailScreen } from './src/screens/QuestionDetailScreen';
import { CommunityScreen } from './src/screens/CommunityScreen';
import { AnalyticsScreen } from './src/screens/AnalyticsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { PlansScreen } from './src/screens/PlansScreen';
import { Subject, Question } from './src/data/mock';
import { colors } from './src/theme';

type Screen =
  | { name: 'home' }
  | { name: 'subject'; subject: Subject }
  | { name: 'question'; question: Question }
  | { name: 'community' }
  | { name: 'analytics' }
  | { name: 'profile' }
  | { name: 'plans' };

export default function App() {
  const [loaded] = useFonts({
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  const [screen, setScreen] = useState<Screen>({ name: 'home' });

  if (!loaded) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color={colors.purple[500]} />
      </View>
    );
  }

  const go = (name: 'home' | 'community' | 'analytics' | 'profile' | 'plans') => setScreen({ name });

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {screen.name === 'home' && (
        <HomeScreen
          onOpenSubject={(subject) => setScreen({ name: 'subject', subject })}
          onGo={go}
        />
      )}
      {screen.name === 'subject' && (
        <SubjectScreen
          subject={screen.subject}
          onBack={() => setScreen({ name: 'home' })}
          onOpenQuestion={(question) => setScreen({ name: 'question', question })}
          onProfile={() => go('profile')}
          onBuy={() => go('plans')}
        />
      )}
      {screen.name === 'question' && (
        <QuestionDetailScreen
          question={screen.question}
          onBack={() => setScreen({ name: 'home' })}
          onProfile={() => go('profile')}
          onBuy={() => go('plans')}
        />
      )}
      {screen.name === 'community' && <CommunityScreen onGo={go} />}
      {screen.name === 'analytics' && <AnalyticsScreen onGo={go} />}
      {screen.name === 'profile' && <ProfileScreen onGo={go} />}
      {screen.name === 'plans' && (
        <PlansScreen onBack={() => setScreen({ name: 'home' })} onProfile={() => go('profile')} />
      )}
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.bg,
  },
});
