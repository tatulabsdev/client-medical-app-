import React, { useState } from 'react';
import { Platform, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { Ionicons } from '@expo/vector-icons';
import { Poppins_700Bold, Poppins_800ExtraBold } from '@expo-google-fonts/poppins';

import { ThemeProvider, useTheme } from './src/theme';
import { ShellProvider } from './src/context/ShellContext';
import { MobileFrame } from './src/components/MobileFrame';
import { ScreenFade } from './src/components/ScreenFade';
import { SidebarDrawer } from './src/components/SidebarDrawer';
import { DesktopSidebar } from './src/components/DesktopSidebar';
import { useResponsive } from './src/utils/useResponsive';

import { HomeScreen } from './src/screens/HomeScreen';
import { SubjectsHubScreen } from './src/screens/SubjectsHubScreen';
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

type Screen =
  | { name: 'home' }
  | { name: 'subjects' }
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

function AppInner() {
  const { isDark } = useTheme();
  const { isDesktop } = useResponsive();
  const [screen, setScreen] = useState<Screen>({ name: 'home' });

  const go = (name: any) => setScreen({ name });

  const handleBackFromQuestion = () => {
    if (screen.name !== 'question') return;
    if (screen.backTo === 'bookmarks') setScreen({ name: 'bookmarks' });
    else if (screen.backTo === 'subject' && screen.backSubject) setScreen({ name: 'subject', subject: screen.backSubject });
    else setScreen({ name: 'home' });
  };

  const handleSidebarNavigate = (target: string, subject?: Subject) => {
    if (target === 'subject' && subject) {
      setScreen({ name: 'subject', subject });
      return;
    }
    if (['home', 'subjects', 'community', 'analytics', 'profile', 'plans', 'bookmarks', 'weakTopics', 'reminders', 'purchases', 'settings'].includes(target)) {
      setScreen({ name: target as any });
    }
  };

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <MobileFrame>
        <View style={{ flex: 1, flexDirection: isDesktop ? 'row' : 'column' }}>
          {isDesktop && (
            <DesktopSidebar onNavigate={handleSidebarNavigate} activeKey={screen.name} />
          )}

          <View style={{ flex: 1, alignItems: 'center' }}>
            <View style={{ flex: 1, width: '100%', maxWidth: 1200 }}>
              <ScreenFade screenKey={screen.name}>
                {screen.name === 'home' && (
                  <HomeScreen
                    onOpenSubject={(subject) => setScreen({ name: 'subject', subject })}
                    onGo={(name) => go(name)}
                  />
                )}
                {screen.name === 'subjects' && (
                  <SubjectsHubScreen
                    onBack={() => setScreen({ name: 'home' })}
                    onOpenSubject={(subject) => setScreen({ name: 'subject', subject })}
                    onGo={(name) => go(name)}
                    onProfile={() => go('profile')}
                    onBuy={() => go('plans')}
                  />
                )}
                {screen.name === 'subject' && (
                  <SubjectScreen
                    subject={screen.subject}
                    onBack={() => setScreen({ name: 'home' })}
                    onOpenQuestion={(question) => setScreen({ name: 'question', question, backTo: 'subject', backSubject: screen.subject })}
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
                {screen.name === 'profile' && <ProfileScreen onGo={go} />}
                {screen.name === 'plans' && <PlansScreen onBack={() => setScreen({ name: 'profile' })} onProfile={() => go('profile')} />}
                {screen.name === 'bookmarks' && (
                  <BookmarksScreen
                    onBack={() => setScreen({ name: 'profile' })}
                    onOpenQuestion={(question) => setScreen({ name: 'question', question, backTo: 'bookmarks' })}
                    onProfile={() => go('profile')}
                    onBuy={() => go('plans')}
                  />
                )}
                {screen.name === 'weakTopics' && <WeakTopicsScreen onBack={() => setScreen({ name: 'profile' })} onProfile={() => go('profile')} onBuy={() => go('plans')} />}
                {screen.name === 'reminders' && <RemindersScreen onBack={() => setScreen({ name: 'profile' })} onProfile={() => go('profile')} onBuy={() => go('plans')} />}
                {screen.name === 'purchases' && <PurchasesScreen onBack={() => setScreen({ name: 'profile' })} onGoPlans={() => go('plans')} onProfile={() => go('profile')} />}
                {screen.name === 'settings' && <SettingsScreen onBack={() => setScreen({ name: 'profile' })} onProfile={() => go('profile')} onBuy={() => go('plans')} />}
              </ScreenFade>

              {!isDesktop && <SidebarDrawer onNavigate={handleSidebarNavigate} />}
            </View>
          </View>
        </View>
      </MobileFrame>
    </>
  );
}

export default function App() {
  useFonts(
    Platform.OS === 'web'
      ? {}
      : { ...Ionicons.font, Poppins_700Bold, Poppins_800ExtraBold }
  );

  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <ShellProvider>
          <AppInner />
        </ShellProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
