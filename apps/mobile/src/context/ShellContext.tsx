import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { userProfile } from '../data/mock';
import { playFeedback } from '../utils/feedback';
import { store } from '../utils/storage';

export type Stage = 'splash' | 'welcome' | 'register' | 'plans' | 'login' | 'app';

export type AppUser = {
  name: string;
  phone: string;
  email: string;
  college: string;
  batch: string;
  yearId: string;
  avatarUri: string | null;
};

export type AppNotification = {
  id: string;
  icon: string;
  tone: 'purple' | 'coral' | 'green' | 'blue';
  title: string;
  body: string;
  time: string;
  target?: string;
  read: boolean;
};

export type Timer = {
  mode: 'focus' | 'break';
  focusMin: number;
  breakMin: number;
  remaining: number; // seconds
  running: boolean;
  sessions: number;
  subject: string;
};

const INITIAL_NOTIFS: AppNotification[] = [
  { id: 'n1', icon: 'flame', tone: 'coral', title: '12-day streak! 🔥', body: 'Answer 7 more questions today to keep it alive.', time: '2m', target: 'home', read: false },
  { id: 'n2', icon: 'pricetag', tone: 'purple', title: '30% off all subjects', body: 'Limited offer ends in 2 days. Unlock every practical set.', time: '1h', target: 'plans', read: false },
  { id: 'n3', icon: 'warning', tone: 'coral', title: 'Weak topic detected', body: 'Your accuracy in Forensic spotters dropped to 41%.', time: '3h', target: 'weakTopics', read: false },
  { id: 'n4', icon: 'chatbubbles', tone: 'blue', title: 'New reply in Community Hall', body: 'Dr. Kavya answered your OSCE checklist question.', time: '5h', target: 'community', read: true },
  { id: 'n5', icon: 'cafe', tone: 'green', title: 'Break time ☕', body: 'You studied 50 minutes straight. Stretch for 5.', time: 'Yesterday', target: 'focus', read: true },
];

type ShellCtxType = {
  stage: Stage;
  setStage: (s: Stage) => void;

  user: AppUser;
  updateUser: (patch: Partial<AppUser>) => void;
  logout: () => void;
  deleteAccount: () => void;

  // navigation (App registers the real handler)
  navigate: (screen: string) => void;
  registerNavigator: (fn: (screen: string) => void) => void;

  // sidebar
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  sidebarPinned: boolean;
  setSidebarPinned: (v: boolean) => void;
  // back-compat names used by older components
  sidebarOpen: boolean;
  openSidebar: () => void;
  closeSidebar: () => void;
  toggleSidebar: () => void;

  // overlays
  notifOpen: boolean;
  setNotifOpen: (v: boolean) => void;
  notifications: AppNotification[];
  unreadCount: number;
  markAllRead: () => void;
  markRead: (id: string) => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;

  // focus mode + timer
  focusMode: boolean;
  setFocusMode: (v: boolean) => void;
  timer: Timer;
  startTimer: () => void;
  pauseTimer: () => void;
  resetTimer: () => void;
  skipPhase: () => void;
  configureTimer: (patch: Partial<Pick<Timer, 'focusMin' | 'breakMin' | 'subject'>>) => void;
};

const defaultUser: AppUser = {
  name: userProfile.name,
  phone: userProfile.phone,
  email: userProfile.email,
  college: userProfile.college,
  batch: userProfile.batch,
  yearId: userProfile.registeredYearId,
  avatarUri: null,
};

const Ctx = createContext<ShellCtxType>(null as unknown as ShellCtxType);

export function ShellProvider({ children }: { children: React.ReactNode }) {
  const [stage, setStage] = useState<Stage>('splash');
  const [user, setUser] = useState<AppUser>(defaultUser);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebarPinned, setPinned] = useState<boolean>(store.get('mbbs.pinned') === '1');
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFS);
  const [searchOpen, setSearchOpen] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const navRef = useRef<(screen: string) => void>(() => {});

  const [timer, setTimer] = useState<Timer>({
    mode: 'focus', focusMin: 25, breakMin: 5, remaining: 25 * 60, running: false, sessions: 0, subject: 'Any subject',
  });

  // single ticking interval for the whole app
  const tickRef = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => {
    if (!timer.running) {
      if (tickRef.current) clearInterval(tickRef.current);
      tickRef.current = null;
      return;
    }
    tickRef.current = setInterval(() => {
      setTimer((t) => {
        if (!t.running) return t;
        if (t.remaining > 1) return { ...t, remaining: t.remaining - 1 };
        playFeedback('success');
        if (t.mode === 'focus') {
          return { ...t, mode: 'break', remaining: t.breakMin * 60, sessions: t.sessions + 1 };
        }
        return { ...t, mode: 'focus', remaining: t.focusMin * 60 };
      });
    }, 1000);
    return () => {
      if (tickRef.current) clearInterval(tickRef.current);
    };
  }, [timer.running]);

  const setSidebarPinned = useCallback((v: boolean) => {
    setPinned(v);
    store.set('mbbs.pinned', v ? '1' : '0');
  }, []);

  const value = useMemo<ShellCtxType>(() => ({
    stage,
    setStage,
    navigate: (screen) => navRef.current(screen),
    registerNavigator: (fn) => { navRef.current = fn; },
    user,
    updateUser: (patch) => setUser((u) => ({ ...u, ...patch })),
    logout: () => {
      setDrawerOpen(false);
      setNotifOpen(false);
      setFocusMode(false);
      setTimer((t) => ({ ...t, running: false }));
      setStage('login');
    },
    deleteAccount: () => {
      setDrawerOpen(false);
      setFocusMode(false);
      setUser(defaultUser);
      setTimer((t) => ({ ...t, running: false, remaining: t.focusMin * 60, mode: 'focus', sessions: 0 }));
      setStage('welcome');
    },

    drawerOpen,
    openDrawer: () => setDrawerOpen(true),
    closeDrawer: () => setDrawerOpen(false),
    toggleDrawer: () => setDrawerOpen((v) => !v),
    sidebarPinned,
    setSidebarPinned,
    sidebarOpen: drawerOpen,
    openSidebar: () => setDrawerOpen(true),
    closeSidebar: () => setDrawerOpen(false),
    toggleSidebar: () => setDrawerOpen((v) => !v),

    notifOpen,
    setNotifOpen,
    notifications,
    unreadCount: notifications.filter((n) => !n.read).length,
    markAllRead: () => setNotifications((l) => l.map((n) => ({ ...n, read: true }))),
    markRead: (id) => setNotifications((l) => l.map((n) => (n.id === id ? { ...n, read: true } : n))),
    searchOpen,
    setSearchOpen,

    focusMode,
    setFocusMode,
    timer,
    startTimer: () => setTimer((t) => ({ ...t, running: true })),
    pauseTimer: () => setTimer((t) => ({ ...t, running: false })),
    resetTimer: () => setTimer((t) => ({ ...t, running: false, mode: 'focus', remaining: t.focusMin * 60 })),
    skipPhase: () =>
      setTimer((t) =>
        t.mode === 'focus'
          ? { ...t, mode: 'break', remaining: t.breakMin * 60, sessions: t.sessions + 1 }
          : { ...t, mode: 'focus', remaining: t.focusMin * 60 }
      ),
    configureTimer: (patch) =>
      setTimer((t) => {
        const next = { ...t, ...patch };
        if (!t.running) next.remaining = (next.mode === 'focus' ? next.focusMin : next.breakMin) * 60;
        return next;
      }),
  }), [stage, user, drawerOpen, sidebarPinned, notifOpen, notifications, searchOpen, focusMode, timer, setSidebarPinned]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useShell = () => useContext(Ctx);
