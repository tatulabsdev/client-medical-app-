import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { colors, fonts, radius, spacing, shadow } from '../theme';

type Props = {
  onGo: (screen: 'home' | 'community' | 'analytics' | 'plans') => void;
};

const ROWS = [
  { icon: 'person-outline', label: '1. Personal details' },
  { icon: 'phone-portrait-outline', label: '2. Device details' },
  { icon: 'card-outline', label: '3. Plan validity, plan & membership details' },
  { icon: 'ticket-outline', label: '4. My coupons (referring, future plans, single-use, progressive offers)' },
  { icon: 'call-outline', label: '5. Contact us' },
] as const;

export function ProfileScreen({ onGo }: Props) {
  return (
    <View style={styles.root}>
      <AppHeader title="Profile" onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <View style={styles.profileCard}>
          <View style={styles.avatarBig}>
            <Text style={styles.avatarBigText}>A</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>Arjun Mehta</Text>
            <Text style={styles.phone}>+91 98765 43210</Text>
            <View style={styles.batchPill}>
              <Text style={styles.batchText}>3rd Year · Medicine</Text>
            </View>
          </View>
        </View>

        <View style={styles.menuCard}>
          {ROWS.map((r, i) => (
            <TouchableOpacity
              key={r.label}
              style={[styles.row, i < ROWS.length - 1 && styles.rowDivider]}
              activeOpacity={0.75}
              onPress={() => { if (r.label.startsWith('3.')) onGo('plans'); }}
            >
              <View style={styles.rowIcon}>
                <Ionicons name={r.icon as any} size={19} color={colors.purple[600]} />
              </View>
              <Text style={styles.rowLabel}>{r.label}</Text>
              <Ionicons name="chevron-forward" size={17} color={colors.muted} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.logout} activeOpacity={0.85}>
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.delete} activeOpacity={0.85}>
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
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    margin: spacing.lg, backgroundColor: colors.white,
    borderRadius: radius.xl, padding: spacing.lg, ...shadow.card,
  },
  avatarBig: {
    width: 62, height: 62, borderRadius: radius.full,
    backgroundColor: colors.purple[100], alignItems: 'center', justifyContent: 'center',
    borderWidth: 3, borderColor: colors.white, ...shadow.card,
  },
  avatarBigText: { fontFamily: fonts.headingExtraBold, fontSize: 22, color: colors.purple[700] },
  name: { fontFamily: fonts.headingBold, fontSize: 17, color: colors.purple[900] },
  phone: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 2 },
  batchPill: {
    alignSelf: 'flex-start', marginTop: 6,
    backgroundColor: colors.purple[50], paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full,
  },
  batchText: { fontFamily: fonts.headingSemi, fontSize: 10, color: colors.purple[700] },
  menuCard: {
    marginHorizontal: spacing.lg, backgroundColor: colors.white,
    borderRadius: radius.xl, overflow: 'hidden', ...shadow.card,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.lg },
  rowDivider: { borderBottomWidth: 1, borderBottomColor: colors.border },
  rowIcon: {
    width: 38, height: 38, borderRadius: radius.md,
    backgroundColor: colors.purple[50], alignItems: 'center', justifyContent: 'center',
  },
  rowLabel: { flex: 1, fontFamily: fonts.headingMedium, fontSize: 13, color: colors.navy, lineHeight: 18 },
  logout: {
    marginHorizontal: spacing.lg, marginTop: spacing.lg,
    backgroundColor: colors.white, borderRadius: radius.lg,
    paddingVertical: 14, alignItems: 'center',
    borderWidth: 1, borderColor: colors.purple[200],
  },
  logoutText: { fontFamily: fonts.headingSemi, fontSize: 14, color: colors.purple[600] },
  delete: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    marginHorizontal: spacing.lg, marginTop: spacing.md,
    backgroundColor: colors.danger, borderRadius: radius.lg, paddingVertical: 14,
  },
  deleteText: { fontFamily: fonts.headingSemi, fontSize: 14, color: '#fff' },
});
