import React, { useEffect, useState } from 'react';
import { Platform, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts } from 'expo-font';
import { appFonts } from './src/fonts';

import { ThemeProvider, useTheme } from './src/theme';
import { ShellProvider, useShell } from './src/context/ShellContext';
import { NotificationPanel } from './src/components/NotificationPanel';
import { SearchOverlay } from './src/components/SearchOverlay';
import { SplashScreen, WelcomeScreen, RegisterScreen, PlansSuggestScreen, LoginScreen } from './src/screens/AuthScreens';
import { FocusScreen } from './src/screens/FocusScreen';
import { ContactScreen } from './src/screens/ContactScreen';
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
  | { name: 'settings' }
  | { name: 'focus' }
  | { name: 'contact' };

function AppInner() {
  const { isDark } = useTheme();
  const { isDesktop } = useResponsive();
  const { stage, focusMode, registerNavigator, setNotifOpen } = useShell();
  const [screen, setScreen] = useState<Screen>({ name: 'home' });

  const go = (name: any) => { setNotifOpen(false); setScreen({ name }); };
  useEffect(() => { registerNavigator((n) => go(n)); }, []);
  // fresh session always lands on Home
  useEffect(() => { if (stage === 'login' || stage === 'welcome') setScreen({ name: 'home' }); }, [stage]);

  if (stage === 'splash') return <SplashScreen />;
  if (stage === 'welcome') return <WelcomeScreen />;
  if (stage === 'register') return <RegisterScreen />;
  if (stage === 'plans') return <PlansSuggestScreen />;
  if (stage === 'login') return <LoginScreen />;

  const activeKey = screen.name === 'subject' || screen.name === 'question' ? 'subjects' : screen.name;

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
    if (['home', 'subjects', 'community', 'analytics', 'profile', 'plans', 'bookmarks', 'weakTopics', 'reminders', 'purchases', 'settings', 'focus', 'contact'].includes(target)) {
      setScreen({ name: target as any });
    }
  };

  return (
    <>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <MobileFrame>
        <View style={{ flex: 1, flexDirection: isDesktop ? 'row' : 'column' }}>
          {isDesktop && !focusMode && (
            <DesktopSidebar onNavigate={handleSidebarNavigate} activeKey={activeKey} />
          )}

          <View style={{ flex: 1, alignItems: 'center' }}>
            <View style={{ flex: 1, width: '100%' }}>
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
                {screen.name === 'focus' && <FocusScreen onGo={go} onProfile={() => go('profile')} onBuy={() => go('plans')} />}
                {screen.name === 'contact' && <ContactScreen onBack={() => setScreen({ name: 'profile' })} onProfile={() => go('profile')} onBuy={() => go('plans')} />}
              </ScreenFade>

              {!isDesktop && !focusMode && <SidebarDrawer onNavigate={handleSidebarNavigate} activeKey={activeKey} />}
              <NotificationPanel />
            </View>
          </View>
        </View>
      </MobileFrame>
      <SearchOverlay
        onOpenSubject={(subject) => setScreen({ name: 'subject', subject })}
        onOpenQuestion={(question) => setScreen({ name: 'question', question, backTo: 'home' })}
      />
    </>
  );
}

function FontGate({ children }: { children: React.ReactNode }) {
  const [loaded, error] = useFonts(appFonts as any);
  // Never block forever: if a font fails, render anyway with system fallbacks.
  if (!loaded && !error) return <View style={{ flex: 1, backgroundColor: '#F7F5FD' }} />;
  return <>{children}</>;
}

export default function App() {
  return (
    <SafeAreaProvider>
      <FontGate>
        <ThemeProvider>
          <ShellProvider>
            <AppInner />
          </ShellProvider>
        </ThemeProvider>
      </FontGate>
    </SafeAreaProvider>
  );
}
