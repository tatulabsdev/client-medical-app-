import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, fonts, radius } from '../theme';
import { subjectsByYear, years, Subject } from '../data/mock';
import { playFeedback } from '../utils/feedback';
import { useShell } from '../context/ShellContext';
import { Avatar } from './Avatar';

type Props = {
  onNavigate: (target: string, subject?: Subject) => void;
  activeKey?: string;
  /** icon-only rail */
  collapsed?: boolean;
  onClose?: () => void;
  onTogglePin?: () => void;
  pinned?: boolean;
};

type Item = { key: string; label: string; icon: keyof typeof Ionicons.glyphMap; activeIcon: keyof typeof Ionicons.glyphMap; badge?: number };

const GROUPS: { title: string; items: Item[] }[] = [
  {
    title: 'STUDY',
    items: [
      { key: 'home', label: 'Home', icon: 'home-outline', activeIcon: 'home' },
      { key: 'subjects', label: 'Subjects', icon: 'library-outline', activeIcon: 'library' },
      { key: 'focus', label: 'Focus Mode', icon: 'timer-outline', activeIcon: 'timer' },
      { key: 'bookmarks', label: 'Bookmarks', icon: 'bookmark-outline', activeIcon: 'bookmark' },
      { key: 'reminders', label: 'Reminders', icon: 'alarm-outline', activeIcon: 'alarm' },
    ],
  },
  {
    title: 'GROW',
    items: [
      { key: 'analytics', label: 'Analytics', icon: 'stats-chart-outline', activeIcon: 'stats-chart' },
      { key: 'community', label: 'Community Hall', icon: 'chatbubbles-outline', activeIcon: 'chatbubbles' },
    ],
  },
];

export function SidebarContent({ onNavigate, activeKey, collapsed = false, onClose, onTogglePin, pinned }: Props) {
  const { colors, isDark, toggle } = useTheme();
  const { user, logout, timer } = useShell();
  const [openYear, setOpenYear] = useState<string | null>(user.yearId);

  const go = (key: string, subject?: Subject) => {
    playFeedback('tap');
    onNavigate(key, subject);
  };

  const mmss = `${String(Math.floor(timer.remaining / 60)).padStart(2, '0')}:${String(timer.remaining % 60).padStart(2, '0')}`;

  return (
    <View style={{ flex: 1 }}>
      {/* brand */}
      <View style={[styles.brandRow, collapsed && { justifyContent: 'center' }]}>
        <LinearGradient colors={['#B39DFF', '#7C3AED', '#4C1D95']} style={styles.brandIcon}>
          <Ionicons name="medkit" size={19} color="#fff" />
        </LinearGradient>
        {!collapsed && (
          <View style={{ flex: 1 }}>
            <Text style={[styles.brandTitle, { color: colors.navy }]} numberOfLines={1}>MBBS Study</Text>
            <Text style={[styles.brandSub, { color: colors.muted }]} numberOfLines={1}>Practical Exam Prep</Text>
          </View>
        )}
        {!collapsed && onTogglePin && (
          <TouchableOpacity onPress={onTogglePin} style={[styles.smallBtn, { backgroundColor: pinned ? colors.purple[500] : colors.cardAlt, borderColor: colors.border }]}>
            <Ionicons name={pinned ? 'lock-closed' : 'lock-open-outline'} size={14} color={pinned ? '#fff' : colors.muted} />
          </TouchableOpacity>
        )}
        {!collapsed && onClose && (
          <TouchableOpacity onPress={() => { playFeedback('tap'); onClose(); }} style={[styles.smallBtn, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
            <Ionicons name="close" size={16} color={colors.navy} />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 12 }} style={{ flex: 1 }}>
        {GROUPS.map((g) => (
          <View key={g.title} style={{ marginBottom: 6 }}>
            {collapsed ? (
              <View style={[styles.groupLine, { backgroundColor: colors.border }]} />
            ) : (
              <Text style={[styles.groupLabel, { color: colors.muted }]}>{g.title}</Text>
            )}
            {g.items.map((it) => {
              const active = activeKey === it.key;
              const timerLive = it.key === 'focus' && timer.running;
              return (
                <TouchableOpacity
                  key={it.key}
                  activeOpacity={0.8}
                  onPress={() => go(it.key)}
                  style={[
                    styles.item,
                    collapsed && { justifyContent: 'center', paddingHorizontal: 0 },
                    active && { backgroundColor: colors.purple[50], borderColor: colors.purple[300] },
                  ]}
                >
                  {active && <View style={[styles.activeBar, { backgroundColor: colors.purple[500] }]} />}
                  <View style={[styles.itemIcon, active && { backgroundColor: colors.purple[500] }]}>
                    <Ionicons name={active ? it.activeIcon : it.icon} size={18} color={active ? '#fff' : colors.purple[600]} />
                  </View>
                  {!collapsed && (
                    <>
                      <Text style={[styles.itemText, { color: active ? colors.purple[700] : colors.navy }]} numberOfLines={1}>{it.label}</Text>
                      {timerLive && (
                        <View style={[styles.livePill, { backgroundColor: colors.coral[100] }]}>
                          <Text style={[styles.liveText, { color: colors.coral[600] }]}>{mmss}</Text>
                        </View>
                      )}
                    </>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}

        {collapsed && (
          <View style={{ alignItems: 'center', gap: 6, marginTop: 4 }}>
            <View style={[styles.groupLine, { backgroundColor: colors.border, alignSelf: 'stretch' }]} />
            {years.map((y, i) => (
              <TouchableOpacity key={y.id} onPress={() => go('subjects')} style={[styles.yearChip, { backgroundColor: y.id === user.yearId ? colors.purple[500] : colors.cardAlt, borderColor: colors.border }]}>
                <Text style={{ fontFamily: fonts.headingBold, fontSize: 11, color: y.id === user.yearId ? '#fff' : colors.navy }}>{['I', 'II', 'III', 'IV'][i]}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
        {!collapsed && (
          <View style={{ marginTop: 4 }}>
            <Text style={[styles.groupLabel, { color: colors.muted }]}>EXPLORE BY YEAR</Text>
            {years.map((y) => {
              const open = openYear === y.id;
              const subs = subjectsByYear[y.id] ?? [];
              return (
                <View key={y.id}>
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => { playFeedback('tap'); setOpenYear(open ? null : y.id); }}
                    style={styles.yearRow}
                  >
                    <View style={[styles.yearDot, { backgroundColor: open ? colors.purple[500] : colors.purple[300] }]} />
                    <Text style={[styles.yearText, { color: colors.navy }]}>{y.name}{y.id === user.yearId ? '  ★' : ''}</Text>
                    <Text style={[styles.yearCount, { color: colors.muted }]}>{subs.length}</Text>
                    <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={14} color={colors.muted} />
                  </TouchableOpacity>
                  {open && subs.map((s) => (
                    <TouchableOpacity key={s.id} activeOpacity={0.8} onPress={() => go('subject', s)} style={styles.subRow}>
                      <View style={[styles.subBar, { backgroundColor: s.accent }]} />
                      <Text style={[styles.subText, { color: colors.navy }]} numberOfLines={1}>{s.name}</Text>
                      <Ionicons name="chevron-forward" size={13} color={colors.muted} />
                    </TouchableOpacity>
                  ))}
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>

      {/* footer: user + logout, always visible */}
      <View style={[styles.footer, { borderTopColor: colors.border }]}>
        {!collapsed ? (
          <TouchableOpacity activeOpacity={0.85} onPress={() => go('profile')} style={[styles.userCard, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
            <Avatar size={40} online />
            <View style={{ flex: 1 }}>
              <Text style={[styles.userName, { color: colors.navy }]} numberOfLines={1}>{user.name}</Text>
              <Text style={[styles.userMeta, { color: colors.muted }]} numberOfLines={1}>{years.find((y) => y.id === user.yearId)?.name}</Text>
            </View>
          </TouchableOpacity>
        ) : (
          <View style={{ alignItems: 'center', marginBottom: 8 }}><Avatar size={40} online /></View>
        )}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => { playFeedback('tap'); toggle(); }}
          style={[styles.logout, { borderColor: colors.border, backgroundColor: colors.cardAlt }, collapsed && { paddingHorizontal: 0 }]}
        >
          <Ionicons name={isDark ? 'sunny-outline' : 'moon-outline'} size={18} color={colors.navy} />
          {!collapsed && <Text style={[styles.logoutText, { color: colors.navy }]}>{isDark ? 'Light mode' : 'Dark mode'}</Text>}
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => { playFeedback('tap'); onClose?.(); logout(); }}
          style={[styles.logout, { borderColor: colors.coral[300], backgroundColor: colors.coral[50] }, collapsed && { paddingHorizontal: 0 }]}
        >
          <Ionicons name="log-out-outline" size={18} color={colors.coral[600]} />
          {!collapsed && <Text style={[styles.logoutText, { color: colors.coral[600] }]}>Log out</Text>}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 14, minHeight: 40 },
  brandIcon: { width: 40, height: 40, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  brandTitle: { fontFamily: fonts.headingExtraBold, fontSize: 16 },
  brandSub: { fontFamily: fonts.body, fontSize: 11 },
  smallBtn: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  groupLabel: { fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1.2, marginTop: 8, marginBottom: 4, paddingHorizontal: 10 },
  groupLine: { height: 1, marginVertical: 8, marginHorizontal: 14 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 11, paddingHorizontal: 8, paddingVertical: 7, borderRadius: radius.lg, borderWidth: 1, borderColor: 'transparent', marginBottom: 2, overflow: 'hidden' },
  activeBar: { position: 'absolute', left: 0, top: 9, bottom: 9, width: 3, borderRadius: 3 },
  itemIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  itemText: { flex: 1, fontFamily: fonts.headingSemi, fontSize: 13 },
  livePill: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 99 },
  liveText: { fontFamily: fonts.bodyBold, fontSize: 11 },
  yearChip: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  yearRow: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 12, paddingVertical: 9 },
  yearDot: { width: 7, height: 7, borderRadius: 4 },
  yearText: { flex: 1, fontFamily: fonts.headingSemi, fontSize: 12.5 },
  yearCount: { fontFamily: fonts.bodyMedium, fontSize: 11 },
  subRow: { flexDirection: 'row', alignItems: 'center', gap: 9, paddingLeft: 30, paddingRight: 12, paddingVertical: 8 },
  subBar: { width: 3, height: 18, borderRadius: 3 },
  subText: { flex: 1, fontFamily: fonts.bodyMedium, fontSize: 12.5 },
  footer: { borderTopWidth: 1, paddingTop: 12, gap: 8 },
  userCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 9, borderRadius: radius.xl, borderWidth: 1 },
  userName: { fontFamily: fonts.headingBold, fontSize: 13 },
  userMeta: { fontFamily: fonts.body, fontSize: 11 },
  logout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: radius.lg, paddingVertical: 11, borderWidth: 1 },
  logoutText: { fontFamily: fonts.headingBold, fontSize: 13 },
});
