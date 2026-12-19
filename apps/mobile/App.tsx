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

import { MobileFrame } from './src/components/MobileFrame';
import { HomeScreen } from './src/screens/HomeScreen';
import { SubjectScreen } from './src/screens/SubjectScreen';
import { QuestionDetailScreen } from './src/screens/QuestionDetailScreen';
import { CommunityScreen } from './src/screens/CommunityScreen';
import { AnalyticsScreen } from './src/screens/AnalyticsScreen';
import { ProfileScreen } from './src/screens/ProfileScreen';
import { PlansScreen } from './src/screens/PlansScreen';
import { BookmarksScreen } from './src/screens/BookmarksScreen';
import { WeakTopicsScreen } from './src/screens/WeakTopicsScreen';
import { RemindersScreen } from './src/screens/RemindersScreen';
import { PurchasesScreen } from './src/screens/PurchasesScreen';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { Subject, Question } from './src/data/mock';
import { colors } from './src/theme';

type Screen =
  | { name: 'home' }
  | { name: 'subject'; subject: Subject }
  | { name: 'question'; question: Question; backTo: 'home' | 'bookmarks' | 'subject'; backSubject?: Subject }
  | { name: 'community' }
  | { name: 'analytics' }
  | { name: 'profile' }
  | { name: 'plans' }
  | { name: 'bookmarks' }
  | { name: 'weakTopics' }
  | { name: 'reminders' }
  | { name: 'purchases' }
  | { name: 'settings' };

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

  const go = (name: any) => setScreen({ name });

  const handleBackFromQuestion = () => {
    if (screen.name !== 'question') return;
    if (screen.backTo === 'bookmarks') setScreen({ name: 'bookmarks' });
    else if (screen.backTo === 'subject' && screen.backSubject)
      setScreen({ name: 'subject', subject: screen.backSubject });
    else setScreen({ name: 'home' });
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <MobileFrame>
        {screen.name === 'home' && (
          <HomeScreen
            onOpenSubject={(subject) => setScreen({ name: 'subject', subject })}
            onGo={(name) => go(name)}
          />
        )}

        {screen.name === 'subject' && (
          <SubjectScreen
            subject={screen.subject}
            onBack={() => setScreen({ name: 'home' })}
            onOpenQuestion={(question) =>
              setScreen({ name: 'question', question, backTo: 'subject', backSubject: screen.subject })
            }
            onProfile={() => go('profile')}
            onBuy={() => go('plans')}
          />
        )}

        {screen.name === 'question' && (
          <QuestionDetailScreen
            question={screen.question}
            onBack={handleBackFromQuestion}
            onProfile={() => go('profile')}
            onBuy={() => go('plans')}
          />
        )}

        {screen.name === 'community' && <CommunityScreen onGo={go} />}
        {screen.name === 'analytics' && <AnalyticsScreen onGo={go} />}

        {screen.name === 'profile' && (
          <ProfileScreen
            onGo={(name) => go(name)}
          />
        )}

        {screen.name === 'plans' && (
          <PlansScreen onBack={() => setScreen({ name: 'home' })} onProfile={() => go('profile')} />
        )}

        {screen.name === 'bookmarks' && (
          <BookmarksScreen
            onBack={() => setScreen({ name: 'profile' })}
            onOpenQuestion={(question) => setScreen({ name: 'question', question, backTo: 'bookmarks' })}
            onProfile={() => go('profile')}
            onBuy={() => go('plans')}
          />
        )}

        {screen.name === 'weakTopics' && (
          <WeakTopicsScreen
            onBack={() => setScreen({ name: 'profile' })}
            onProfile={() => go('profile')}
            onBuy={() => go('plans')}
          />
        )}

        {screen.name === 'reminders' && (
          <RemindersScreen
            onBack={() => setScreen({ name: 'profile' })}
            onProfile={() => go('profile')}
            onBuy={() => go('plans')}
          />
        )}

        {screen.name === 'purchases' && (
          <PurchasesScreen
            onBack={() => setScreen({ name: 'profile' })}
            onGoPlans={() => go('plans')}
            onProfile={() => go('profile')}
          />
        )}

        {screen.name === 'settings' && (
          <SettingsScreen
            onBack={() => setScreen({ name: 'profile' })}
            onProfile={() => go('profile')}
            onBuy={() => go('plans')}
          />
        )}
      </MobileFrame>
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
