import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { userProfile } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onGo: (screen: 'home' | 'community' | 'analytics' | 'plans' | 'bookmarks' | 'weakTopics' | 'reminders' | 'purchases' | 'settings') => void;
};

const ROWS = [
  { key: 'personal', icon: 'person-outline', label: '1. Personal details' },
  { key: 'device', icon: 'phone-portrait-outline', label: '2. Device details' },
  { key: 'purchases', icon: 'card-outline', label: '3. My purchases and offers' },
  { key: 'plan', icon: 'ribbon-outline', label: '4. Plan validity, plan & membership details' },
  { key: 'bookmarks', icon: 'bookmark-outline', label: '5. Bookmarks' },
  { key: 'weakTopics', icon: 'warning-outline', label: '6. Weak topics' },
  { key: 'reminders', icon: 'alarm-outline', label: '7. Reminders & break alerts' },
  { key: 'settings', icon: 'settings-outline', label: '8. Settings' },
  { key: 'community', icon: 'people-outline', label: '9. Community Hall' },
  { key: 'contact', icon: 'call-outline', label: '10. Contact us' },
] as const;

export function ProfileScreen({ onGo }: Props) {
  const handleRow = (key: string) => {
    playFeedback('tap');
    if (key === 'purchases') onGo('purchases');
    else if (key === 'plan') onGo('plans');
    else if (key === 'bookmarks') onGo('bookmarks');
    else if (key === 'weakTopics') onGo('weakTopics');
    else if (key === 'reminders') onGo('reminders');
    else if (key === 'settings') onGo('settings');
    else if (key === 'community') onGo('community');
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Profile & Account" onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <View style={styles.profileCard}>
          <View style={styles.avatarBig}>
            <Ionicons name="person" size={28} color={colors.purple[700]} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{userProfile.name}</Text>
            <Text style={styles.phone}>{userProfile.phone}</Text>
            <View style={styles.batchPill}>
              <Text style={styles.batchText}>
                {userProfile.registeredYearLabel} · {userProfile.college}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.menuCard}>
          {ROWS.map((r, i) => (
            <TouchableOpacity
              key={r.key}
              style={[styles.row, i < ROWS.length - 1 && styles.rowDivider]}
              activeOpacity={0.78}
              onPress={() => handleRow(r.key)}
            >
              <View style={styles.rowIcon}>
                <Ionicons name={r.icon as any} size={19} color={colors.purple[600]} />
              </View>
              <Text style={styles.rowLabel}>{r.label}</Text>
              <Ionicons name="chevron-forward" size={17} color={colors.muted} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.logout}
          activeOpacity={0.85}
          onPress={() => playFeedback('tap')}
        >
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.delete}
          activeOpacity={0.85}
          onPress={() => playFeedback('error')}
        >
          <Ionicons name="trash-outline" size={16} color="#fff" />
          <Text style={styles.deleteText}>Delete Account</Text>
        </TouchableOpacity>
      </ScrollView>

      <BottomNav
        active="profile"
        onChange={(key) => {
          if (key === 'home') onGo('home');
          if (key === 'community') onGo('community');
          if (key === 'analytics') onGo('analytics');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    margin: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadow.card,
  },
  avatarBig: {
    width: 60,
    height: 60,
    borderRadius: radius.full,
    backgroundColor: colors.purple[100],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.white,
    ...shadow.card,
  },
  name: { fontFamily: fonts.headingBold, fontSize: 17, color: colors.purple[900] },
  phone: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 2 },
  batchPill: {
    alignSelf: 'flex-start',
    marginTop: 6,
    backgroundColor: colors.purple[50],
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.full,
  },
  batchText: { fontFamily: fonts.headingSemi, fontSize: 10, color: colors.purple[700] },
  menuCard: {
    marginHorizontal: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    overflow: 'hidden',
    ...shadow.card,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.purple[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: { flex: 1, fontFamily: fonts.headingMedium, fontSize: 13, color: colors.navy },
  logout: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    paddingVertical: 13,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.purple[200],
  },
  logoutText: { fontFamily: fonts.headingSemi, fontSize: 14, color: colors.purple[600] },
  delete: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginHorizontal: spacing.lg,
    marginTop: spacing.md,
    backgroundColor: colors.danger,
    borderRadius: radius.lg,
    paddingVertical: 13,
  },
  deleteText: { fontFamily: fonts.headingSemi, fontSize: 14, color: '#fff' },
});
