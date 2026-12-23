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
import { RemindersScreen } from './src/screens/RemindersScreen';
import { AboutScreen } from './src/screens/AboutScreen';
import { FaqScreen } from './src/screens/FaqScreen';
import { DataProvider } from './src/context/DataContext';
import { questionsFor, findSubject } from './src/data/content';
import { SettingsScreen } from './src/screens/SettingsScreen';
import { Subject, Question } from './src/data/mock';

type Screen =
  | { name: 'home' }
  | { name: 'subjects' }
  | { name: 'subject'; subject: Subject; category: string }
  | { name: 'question'; question: Question; list: Question[]; subject: Subject; from: 'subject' | 'bookmarks' }
  | { name: 'community' }
  | { name: 'analytics' }
  | { name: 'profile' }
  | { name: 'plans' }
  | { name: 'bookmarks' }
  | { name: 'reminders' }
  | { name: 'settings' }
  | { name: 'focus' }
  | { name: 'about' }
  | { name: 'faq' }
  | { name: 'contact' };

const SIMPLE = ['home', 'subjects', 'community', 'analytics', 'profile', 'plans', 'bookmarks', 'reminders', 'settings', 'focus', 'about', 'faq', 'contact'];

function AppInner() {
  const { isDark } = useTheme();
  const { isDesktop } = useResponsive();
  const { stage, focusMode, registerNavigator, setNotifOpen } = useShell();
  const [screen, setScreen] = useState<Screen>({ name: 'home' });

  const go = (name: any) => { setNotifOpen(false); if (SIMPLE.includes(name)) setScreen({ name }); };
  useEffect(() => { registerNavigator((n) => go(n)); }, []);
  // fresh session always lands on Home
  useEffect(() => { if (stage === 'login' || stage === 'welcome') setScreen({ name: 'home' }); }, [stage]);

  if (stage === 'splash') return <SplashScreen />;
  if (stage === 'welcome') return <WelcomeScreen />;
  if (stage === 'register') return <RegisterScreen />;
  if (stage === 'plans') return <PlansSuggestScreen />;
  if (stage === 'login') return <LoginScreen />;

  const activeKey = screen.name === 'subject' || screen.name === 'question' ? 'subjects' : screen.name;

  const openSubject = (subject: Subject, category?: string) =>
    setScreen({ name: 'subject', subject, category: category ?? subject.categories[0].name });
  const openQuestion = (question: Question, list?: Question[], from: 'subject' | 'bookmarks' = 'subject') => {
    const found = findSubject(question.subjectName);
    if (!found) return;
    setScreen({ name: 'question', question, subject: found.subject, list: list ?? questionsFor(found.subject, question.categoryName), from });
  };
  const handleBackFromQuestion = () => {
    if (screen.name !== 'question') return;
    if (screen.from === 'bookmarks') setScreen({ name: 'bookmarks' });
    else setScreen({ name: 'subject', subject: screen.subject, category: screen.question.categoryName });
  };
  const handleSidebarNavigate = (target: string, subject?: Subject) => {
    if (target === 'subject' && subject) return openSubject(subject);
    if (SIMPLE.includes(target)) setScreen({ name: target as any });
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
              <ScreenFade screenKey={screen.name === 'question' ? `q:${screen.question.id}` : screen.name}>
                {screen.name === 'home' && <HomeScreen onOpenSubject={openSubject} onGo={go} />}
                {screen.name === 'subjects' && (
                  <SubjectsHubScreen onBack={() => go('home')} onOpenSubject={(s) => openSubject(s)} onGo={go} onProfile={() => go('profile')} onBuy={() => go('plans')} />
                )}
                {screen.name === 'subject' && (
                  <SubjectScreen
                    subject={screen.subject}
                    category={screen.category}
                    onPickCategory={(c) => setScreen({ name: 'subject', subject: screen.subject, category: c })}
                    onBack={() => go('subjects')}
                    onOpenQuestion={(q, list) => openQuestion(q, list, 'subject')}
                    onProfile={() => go('profile')}
                    onBuy={() => go('plans')}
                  />
                )}
                {screen.name === 'question' && (
                  <QuestionDetailScreen
                    question={screen.question}
                    list={screen.list}
                    subject={screen.subject}
                    onNavigate={(q) => setScreen({ ...screen, question: q })}
                    onPickCategory={(c) => setScreen({ name: 'subject', subject: screen.subject, category: c })}
                    onBack={handleBackFromQuestion}
                    onProfile={() => go('profile')}
                    onBuy={() => go('plans')}
                  />
                )}
                {screen.name === 'community' && <CommunityScreen onGo={go} />}
                {screen.name === 'analytics' && <AnalyticsScreen onGo={go} />}
                {screen.name === 'profile' && <ProfileScreen onGo={go} />}
                {screen.name === 'plans' && <PlansScreen onBack={() => go('home')} onProfile={() => go('profile')} />}
                {screen.name === 'bookmarks' && (
                  <BookmarksScreen onBack={() => go('home')} onOpenQuestion={(q, l) => openQuestion(q, l, 'bookmarks')} onProfile={() => go('profile')} onBuy={() => go('plans')} onGo={go} />
                )}
                {screen.name === 'reminders' && <RemindersScreen onBack={() => go('home')} onProfile={() => go('profile')} onBuy={() => go('plans')} />}
                {screen.name === 'settings' && <SettingsScreen onBack={() => go('profile')} onProfile={() => go('profile')} onBuy={() => go('plans')} />}
                {screen.name === 'focus' && <FocusScreen onGo={go} onProfile={() => go('profile')} onBuy={() => go('plans')} />}
                {screen.name === 'about' && <AboutScreen onBack={() => go('profile')} onProfile={() => go('profile')} onBuy={() => go('plans')} />}
                {screen.name === 'faq' && <FaqScreen onBack={() => go('profile')} onProfile={() => go('profile')} onBuy={() => go('plans')} onContact={() => go('contact')} />}
                {screen.name === 'contact' && <ContactScreen onBack={() => go('profile')} onProfile={() => go('profile')} onBuy={() => go('plans')} />}
              </ScreenFade>

              {!isDesktop && !focusMode && <SidebarDrawer onNavigate={handleSidebarNavigate} activeKey={activeKey} />}
              <NotificationPanel />
            </View>
          </View>
        </View>
      </MobileFrame>
      <SearchOverlay
        onOpenSubject={(subject) => openSubject(subject)}
        onOpenQuestion={(question) => openQuestion(question)}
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
            <DataProvider>
              <AppInner />
            </DataProvider>
          </ShellProvider>
        </ThemeProvider>
      </FontGate>
    </SafeAreaProvider>
  );
}
