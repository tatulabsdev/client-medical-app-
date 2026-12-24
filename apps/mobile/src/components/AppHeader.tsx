import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, fonts, radius, spacing } from '../theme';
import { useShell } from '../context/ShellContext';
import { useResponsive } from '../utils/useResponsive';
import { playFeedback } from '../utils/feedback';
import { Avatar } from './Avatar';

type Props = {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  onProfile?: () => void;
  onBuy?: () => void;
};

function IconBtn({ icon, onPress, badge, active }: { icon: keyof typeof Ionicons.glyphMap; onPress: () => void; badge?: number; active?: boolean }) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={() => { playFeedback('tap'); onPress(); }}
      style={[styles.iconBtn, { backgroundColor: active ? colors.purple[500] : colors.cardAlt, borderColor: colors.border }]}
    >
      <Ionicons name={icon} size={19} color={active ? '#fff' : colors.navy} />
      {!!badge && (
        <View style={[styles.badge, { backgroundColor: colors.coral[500], borderColor: colors.card }]}>
          <Text style={styles.badgeText}>{badge > 9 ? '9+' : badge}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

export function AppHeader({ title = 'MBBS Study', showBack, onBack, onProfile, onBuy }: Props) {
  const insets = useSafeAreaInsets();
  const { colors, isDark, toggle, canToggle } = useTheme();
  const { toggleDrawer, setNotifOpen, notifOpen, unreadCount, setSearchOpen, focusMode, setFocusMode, timer, navigate } = useShell();
  const { isDesktop, isMobile } = useResponsive();
  const glassWeb: any = Platform.OS === 'web' ? { backdropFilter: 'blur(22px) saturate(170%)', WebkitBackdropFilter: 'blur(22px) saturate(170%)' } : null;
  const mmss = `${String(Math.floor(timer.remaining / 60)).padStart(2, '0')}:${String(timer.remaining % 60).padStart(2, '0')}`;

  // Distraction-free: header collapses to a slim bar.
  if (focusMode) {
    return (
      <View style={[styles.wrap, { paddingTop: insets.top + 8, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={styles.row}>
          <View style={styles.left}>
            {showBack && <IconBtn icon="arrow-back" onPress={() => onBack?.()} />}
            <View style={[styles.focusTag, { backgroundColor: colors.purple[50] }]}>
              <Ionicons name="eye-off" size={14} color={colors.purple[600]} />
              <Text style={[styles.focusTagText, { color: colors.purple[700] }]}>Focus mode</Text>
            </View>
          </View>
          <View style={styles.right}>
            <View style={[styles.timerChip, { backgroundColor: timer.mode === 'focus' ? colors.purple[500] : colors.success }]}>
              <Ionicons name={timer.running ? 'pulse' : 'pause'} size={12} color="#fff" />
              <Text style={styles.timerText}>{mmss}</Text>
            </View>
            <TouchableOpacity onPress={() => { playFeedback('tap'); setFocusMode(false); }} style={[styles.exit, { borderColor: colors.border, backgroundColor: colors.cardAlt }]}>
              <Ionicons name="exit-outline" size={16} color={colors.navy} />
              <Text style={[styles.exitText, { color: colors.navy }]}>Exit</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 10, backgroundColor: colors.tabBarBg, borderBottomColor: colors.glassBorder }, glassWeb]}>
      <View style={styles.row}>
        <View style={[styles.left, isDesktop ? { flexShrink: 0 } : { flex: 1 }]}>
          {showBack ? (
            <IconBtn icon="arrow-back" onPress={() => onBack?.()} />
          ) : !isDesktop ? (
            <IconBtn icon="menu" onPress={toggleDrawer} />
          ) : null}
          <View style={styles.titleWrap}>
            {!isMobile && (
              <LinearGradient colors={['#B39DFF', '#7C3AED']} style={styles.logo}>
                <Ionicons name="medkit" size={13} color="#fff" />
              </LinearGradient>
            )}
            <Text style={[styles.title, { color: colors.navy }]} numberOfLines={1}>{title}</Text>
          </View>
        </View>

        {isDesktop && (
          <TouchableOpacity
            activeOpacity={0.85}
            onPress={() => { playFeedback('tap'); setSearchOpen(true); }}
            style={[styles.searchBar, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}
          >
            <Ionicons name="search" size={17} color={colors.muted} />
            <Text style={[styles.searchText, { color: colors.muted }]} numberOfLines={1}>Search questions, diagrams, key points…</Text>
            <View style={[styles.kbd, { borderColor: colors.border }]}><Text style={[styles.kbdText, { color: colors.muted }]}>/</Text></View>
          </TouchableOpacity>
        )}

        {isDesktop && <View style={{ flex: 1 }} />}
        <View style={styles.right}>
          {!isDesktop && <IconBtn icon="search" onPress={() => setSearchOpen(true)} />}
          {timer.running && (
            <TouchableOpacity activeOpacity={0.85} onPress={() => navigate('focus')} style={[styles.timerChip, { backgroundColor: timer.mode === 'focus' ? colors.purple[500] : colors.success }]}>
              <Ionicons name="timer" size={12} color="#fff" />
              <Text style={styles.timerText}>{mmss}</Text>
            </TouchableOpacity>
          )}
          {!isMobile && <IconBtn icon="eye-off-outline" onPress={() => setFocusMode(true)} />}
          {canToggle && <IconBtn icon={isDark ? 'sunny' : 'moon'} onPress={toggle} />}
          <IconBtn icon={unreadCount ? 'notifications' : 'notifications-outline'} badge={unreadCount} active={notifOpen} onPress={() => setNotifOpen(!notifOpen)} />
          {!isMobile && (
            <TouchableOpacity activeOpacity={0.9} onPress={() => { playFeedback('tap'); onBuy?.(); }} style={[styles.buyWrap, { shadowColor: colors.shadow }]}>
              <LinearGradient colors={['#B39DFF', '#7C3AED', '#5B21B6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.buyPill}>
                <Ionicons name="diamond" size={11} color="#fff" />
                <Text style={styles.buyText}>Buy</Text>
              </LinearGradient>
            </TouchableOpacity>
          )}
          <TouchableOpacity activeOpacity={0.85} onPress={() => { playFeedback('tap'); onProfile?.(); }}>
            <Avatar size={isMobile ? 38 : 42} online />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: spacing.lg, paddingBottom: spacing.md, borderBottomWidth: 1, zIndex: 20 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, width: '100%', maxWidth: 1200, alignSelf: 'center' },
  left: { flexDirection: 'row', alignItems: 'center', gap: 10, minWidth: 0 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  titleWrap: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 1, minWidth: 0 },
  logo: { width: 26, height: 26, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: fonts.headingBold, fontSize: 16, flexShrink: 1, minWidth: 0 },
  iconBtn: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center', borderRadius: radius.full, borderWidth: 1 },
  badge: { position: 'absolute', top: -3, right: -3, minWidth: 17, height: 17, borderRadius: 9, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4, borderWidth: 2 },
  badgeText: { color: '#fff', fontFamily: fonts.bodyBold, fontSize: 9 },
  searchBar: { width: 520, maxWidth: '45%', marginLeft: 12, flexDirection: 'row', alignItems: 'center', gap: 10, height: 42, paddingHorizontal: 14, borderRadius: radius.full, borderWidth: 1 },
  searchText: { flex: 1, fontFamily: fonts.body, fontSize: 13 },
  kbd: { width: 22, height: 22, borderRadius: 6, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  kbdText: { fontFamily: fonts.bodyBold, fontSize: 11 },
  buyWrap: { borderRadius: radius.full, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 14, elevation: 8 },
  buyPill: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 15, height: 38, borderRadius: radius.full },
  buyText: { fontFamily: fonts.headingBold, fontSize: 12.5, color: '#fff' },
  timerChip: { flexDirection: 'row', alignItems: 'center', gap: 5, height: 30, paddingHorizontal: 10, borderRadius: 15 },
  timerText: { fontFamily: fonts.bodyBold, fontSize: 12, color: '#fff' },
  focusTag: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 11, height: 32, borderRadius: 16 },
  focusTagText: { fontFamily: fonts.headingBold, fontSize: 12 },
  exit: { flexDirection: 'row', alignItems: 'center', gap: 5, height: 32, paddingHorizontal: 12, borderRadius: 16, borderWidth: 1 },
  exitText: { fontFamily: fonts.headingSemi, fontSize: 12 },
});
