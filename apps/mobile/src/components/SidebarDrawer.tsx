import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, fonts, radius, spacing } from '../theme';
import { useShell } from '../context/ShellContext';
import { playFeedback } from '../utils/feedback';
import { subjectsByYear, userProfile, years, Subject } from '../data/mock';

type Props = {
  onNavigate: (target: string, subject?: Subject) => void;
};

const FEATURES = [
  { key: 'home', label: 'Home', icon: 'home-outline' as const },
  { key: 'bookmarks', label: 'Bookmarks', icon: 'bookmark-outline' as const },
  { key: 'weakTopics', label: 'Weak Topics', icon: 'warning-outline' as const },
  { key: 'reminders', label: 'Reminders & Break Alerts', icon: 'alarm-outline' as const },
  { key: 'community', label: 'Community Hall', icon: 'people-outline' as const },
  { key: 'plans', label: 'Offers & Plans', icon: 'diamond-outline' as const },
  { key: 'purchases', label: 'My Purchases', icon: 'card-outline' as const },
  { key: 'analytics', label: 'Analytics', icon: 'stats-chart-outline' as const },
  { key: 'profile', label: 'Profile & Account', icon: 'person-outline' as const },
  { key: 'settings', label: 'Settings', icon: 'settings-outline' as const },
];

export function SidebarDrawer({ onNavigate }: Props) {
  const { sidebarOpen, closeSidebar } = useShell();
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const { width } = Dimensions.get('window');
  const panelW = Math.min(340, Math.round(width * 0.86));
  const progress = useRef(new Animated.Value(0)).current;
  const [expandedYear, setExpandedYear] = useState<string | null>(userProfile.registeredYearId);

  useEffect(() => {
    Animated.spring(progress, {
      toValue: sidebarOpen ? 1 : 0,
      useNativeDriver: true,
      damping: 18,
      stiffness: 180,
    }).start();
  }, [sidebarOpen]);

  const translateX = progress.interpolate({ inputRange: [0, 1], outputRange: [-panelW - 12, 0] });

  const handleGo = (key: string, subject?: Subject) => {
    playFeedback('tap');
    closeSidebar();
    onNavigate(key, subject);
  };

  return (
    <View pointerEvents={sidebarOpen ? 'auto' : 'none'} style={StyleSheet.absoluteFill}>
      <Animated.View style={[styles.backdrop, { opacity: progress, backgroundColor: colors.overlay }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={() => { playFeedback('tap'); closeSidebar(); }} />
      </Animated.View>

      <Animated.View
        style={[
          styles.panel,
          {
            width: panelW,
            backgroundColor: colors.card,
            borderRightColor: colors.border,
            transform: [{ translateX }],
            paddingTop: insets.top + 14,
            paddingBottom: insets.bottom + 16,
          },
        ]}
      >
        <View style={styles.topRow}>
          <View style={styles.brandRow}>
            <LinearGradient colors={['#B39DFF', '#7C3AED', '#5B21B6']} style={styles.brandIcon}>
              <Ionicons name="medical" size={18} color="#fff" />
            </LinearGradient>
            <View>
              <Text style={[styles.brandTitle, { color: colors.navy }]}>MBBS Study</Text>
              <Text style={[styles.brandSub, { color: colors.muted }]}>Practical Exam Prep</Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.closeBtn, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}
            onPress={() => { playFeedback('tap'); closeSidebar(); }}
          >
            <Ionicons name="close" size={18} color={colors.navy} />
          </TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 20 }}>
          {/* User mini card */}
          <View style={[styles.userCard, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
            <LinearGradient colors={['#A78BFA', '#7C3AED', '#5B21B6']} style={styles.userDp}>
              <Text style={styles.userInitial}>{userProfile.avatarInitial}</Text>
            </LinearGradient>
            <View style={{ flex: 1 }}>
              <Text style={[styles.userName, { color: colors.navy }]}>{userProfile.name}</Text>
              <Text style={[styles.userMeta, { color: colors.muted }]} numberOfLines={1}>
                {userProfile.registeredYearLabel} · {userProfile.college}
              </Text>
            </View>
          </View>

          <Text style={[styles.sectionLabel, { color: colors.purple[600] }]}>EXPLORE BY YEAR & SUBJECT</Text>

          {years.map((y) => {
            const expanded = expandedYear === y.id;
            const subjects = subjectsByYear[y.id] ?? [];
            const isRegistered = y.id === userProfile.registeredYearId;
            return (
              <View key={y.id} style={{ marginBottom: 6 }}>
                <TouchableOpacity
                  style={[
                    styles.yearRow,
                    { backgroundColor: expanded ? colors.purple[50] : colors.cardAlt, borderColor: colors.border },
                  ]}
                  activeOpacity={0.85}
                  onPress={() => {
                    playFeedback('tap');
                    setExpandedYear(expanded ? null : y.id);
                  }}
                >
                  <View style={[styles.yearDot, { backgroundColor: expanded ? colors.purple[500] : colors.purple[300] }]} />
                  <Text style={[styles.yearText, { color: colors.navy }]}>
                    {y.name} {isRegistered ? '★' : ''}
                  </Text>
                  <Text style={[styles.yearCount, { color: colors.muted }]}>{subjects.length} sub</Text>
                  <Ionicons
                    name={expanded ? 'chevron-up' : 'chevron-down'}
                    size={16}
                    color={colors.muted}
                  />
                </TouchableOpacity>

                {expanded && (
                  <View style={styles.subjectList}>
                    {subjects.map((sub) => (
                      <TouchableOpacity
                        key={sub.id}
                        style={[styles.subjectRow, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}
                        activeOpacity={0.85}
                        onPress={() => handleGo('subject', sub)}
                      >
                        <View style={[styles.subjectAccent, { backgroundColor: sub.accent }]} />
                        <View style={{ flex: 1 }}>
                          <Text style={[styles.subjectName, { color: colors.navy }]} numberOfLines={1}>
                            {sub.name}
                          </Text>
                          <Text style={[styles.subjectMeta, { color: colors.muted }]}>
                            {sub.categories.length} topics · {sub.topics} questions
                          </Text>
                        </View>
                        <Ionicons name="chevron-forward" size={14} color={colors.muted} />
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </View>
            );
          })}

          <Text style={[styles.sectionLabel, { color: colors.purple[600], marginTop: 14 }]}>ALL SECTIONS</Text>

          {FEATURES.map((f) => (
            <TouchableOpacity
              key={f.key}
              style={[styles.featureRow, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}
              activeOpacity={0.85}
              onPress={() => handleGo(f.key)}
            >
              <View style={[styles.featureIcon, { backgroundColor: colors.purple[50] }]}>
                <Ionicons name={f.icon} size={18} color={colors.purple[600]} />
              </View>
              <Text style={[styles.featureText, { color: colors.navy }]}>{f.label}</Text>
              <Ionicons name="chevron-forward" size={15} color={colors.muted} />
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[styles.logoutRow, { borderColor: colors.purple[300], backgroundColor: colors.cardAlt }]}
            activeOpacity={0.85}
            onPress={() => { playFeedback('error'); closeSidebar(); }}
          >
            <Ionicons name="log-out-outline" size={18} color={colors.purple[600]} />
            <Text style={[styles.logoutText, { color: colors.purple[600] }]}>Log out</Text>
          </TouchableOpacity>
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFillObject, zIndex: 80 },
  panel: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    zIndex: 90,
    borderRightWidth: 1,
    paddingHorizontal: spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 6, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 20,
    elevation: 24,
  },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  brandTitle: { fontFamily: fonts.headingExtraBold, fontSize: 16 },
  brandSub: { fontFamily: fonts.body, fontSize: 10.5 },
  closeBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  userCard: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: radius.xl, padding: 10, borderWidth: 1, marginBottom: 12 },
  userDp: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  userInitial: { fontFamily: fonts.headingExtraBold, fontSize: 18, color: '#fff' },
  userName: { fontFamily: fonts.headingBold, fontSize: 13.5 },
  userMeta: { fontFamily: fonts.body, fontSize: 11 },
  sectionLabel: { fontFamily: fonts.headingExtraBold, fontSize: 10, letterSpacing: 1, marginBottom: 6, marginTop: 4 },
  yearRow: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: radius.lg, paddingHorizontal: 12, paddingVertical: 11, borderWidth: 1 },
  yearDot: { width: 8, height: 8, borderRadius: 4 },
  yearText: { fontFamily: fonts.headingBold, fontSize: 13, flex: 1 },
  yearCount: { fontFamily: fonts.body, fontSize: 10.5 },
  subjectList: { marginTop: 6, gap: 6, paddingLeft: 8 },
  subjectRow: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: radius.md, paddingHorizontal: 10, paddingVertical: 9, borderWidth: 1 },
  subjectAccent: { width: 4, height: 26, borderRadius: 4 },
  subjectName: { fontFamily: fonts.headingSemi, fontSize: 12.5 },
  subjectMeta: { fontFamily: fonts.body, fontSize: 10 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: radius.lg, padding: 10, borderWidth: 1, marginBottom: 6 },
  featureIcon: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center' },
  featureText: { flex: 1, fontFamily: fonts.headingSemi, fontSize: 12.5 },
  logoutRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: radius.lg, paddingVertical: 12, borderWidth: 1.5, marginTop: 10 },
  logoutText: { fontFamily: fonts.headingBold, fontSize: 13 },
});
