import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, fonts, radius, spacing } from '../theme';
import { subjectsByYear, userProfile, years, Subject } from '../data/mock';
import { playFeedback } from '../utils/feedback';

type Props = {
  onNavigate: (target: string, subject?: Subject) => void;
  onClose?: () => void;
  activeKey?: string;
};

const FEATURES = [
  { key: 'home', label: 'Home', icon: 'home-outline' as const },
  { key: 'subjects', label: 'Subjects', icon: 'library-outline' as const },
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

export function SidebarContent({ onNavigate, onClose, activeKey }: Props) {
  const { colors } = useTheme();
  const [expandedYear, setExpandedYear] = useState<string | null>(userProfile.registeredYearId);

  const handleGo = (key: string, subject?: Subject) => {
    playFeedback('tap');
    onNavigate(key, subject);
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 24 }}>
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
        {onClose && (
          <TouchableOpacity
            style={[styles.closeBtn, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}
            onPress={() => { playFeedback('tap'); onClose(); }}
          >
            <Ionicons name="close" size={18} color={colors.navy} />
          </TouchableOpacity>
        )}
      </View>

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
              style={[styles.yearRow, { backgroundColor: expanded ? colors.purple[50] : colors.cardAlt, borderColor: colors.border }]}
              activeOpacity={0.85}
              onPress={() => { playFeedback('tap'); setExpandedYear(expanded ? null : y.id); }}
            >
              <View style={[styles.yearDot, { backgroundColor: expanded ? colors.purple[500] : colors.purple[300] }]} />
              <Text style={[styles.yearText, { color: colors.navy }]}>
                {y.name} {isRegistered ? '★' : ''}
              </Text>
              <Text style={[styles.yearCount, { color: colors.muted }]}>{subjects.length} sub</Text>
              <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={16} color={colors.muted} />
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
                      <Text style={[styles.subjectName, { color: colors.navy }]} numberOfLines={1}>{sub.name}</Text>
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

      {FEATURES.map((f) => {
        const active = activeKey === f.key;
        return (
          <TouchableOpacity
            key={f.key}
            style={[styles.featureRow, { backgroundColor: colors.cardAlt, borderColor: active ? colors.purple[400] : colors.border }]}
            activeOpacity={0.85}
            onPress={() => handleGo(f.key)}
          >
            <View style={[styles.featureIcon, { backgroundColor: active ? colors.purple[500] : colors.purple[50] }]}>
              <Ionicons name={f.icon} size={18} color={active ? '#fff' : colors.purple[600]} />
            </View>
            <Text style={[styles.featureText, { color: active ? colors.purple[700] : colors.navy }]}>{f.label}</Text>
            <Ionicons name="chevron-forward" size={15} color={colors.muted} />
          </TouchableOpacity>
        );
      })}

      <TouchableOpacity
        style={[styles.logoutRow, { borderColor: colors.purple[300], backgroundColor: colors.cardAlt }]}
        activeOpacity={0.85}
        onPress={() => { playFeedback('error'); onClose?.(); }}
      >
        <Ionicons name="log-out-outline" size={18} color={colors.purple[600]} />
        <Text style={[styles.logoutText, { color: colors.purple[600] }]}>Log out</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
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
