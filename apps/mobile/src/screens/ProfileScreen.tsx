import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { userProfile } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { Container } from '../components/Container';
import { playFeedback } from '../utils/feedback';

type Props = { onGo: (screen: string) => void };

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
  const { colors } = useTheme();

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
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Profile & Account" onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
<Container maxWidth={720}>
        <View style={[styles.profileCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
          <View style={[styles.avatarWrap, { borderColor: colors.card, shadowColor: colors.shadow }]}>
            <LinearGradient colors={['#A78BFA', '#7C3AED', '#5B21B6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.avatarGrad}>
              <Text style={styles.avatarInitial}>{userProfile.avatarInitial}</Text>
            </LinearGradient>
            <View style={[styles.avatarOnline, { borderColor: colors.card }]} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.name, { color: colors.navy }]}>{userProfile.name}</Text>
            <Text style={[styles.phone, { color: colors.muted }]}>{userProfile.phone}</Text>
            <View style={[styles.batchPill, { backgroundColor: colors.cardAlt }]}>
              <Text style={[styles.batchText, { color: colors.purple[700] }]}>{userProfile.registeredYearLabel} · {userProfile.college}</Text>
            </View>
          </View>
        </View>

        <View style={[styles.menuCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
          {ROWS.map((r, i) => (
            <TouchableOpacity
              key={r.key}
              style={[styles.row, i < ROWS.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]}
              activeOpacity={0.8}
              onPress={() => handleRow(r.key)}
            >
              <View style={[styles.rowIcon, { backgroundColor: colors.purple[50] }]}>
                <Ionicons name={r.icon as any} size={19} color={colors.purple[600]} />
              </View>
              <Text style={[styles.rowLabel, { color: colors.navy }]}>{r.label}</Text>
              <Ionicons name="chevron-forward" size={17} color={colors.muted} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={[styles.logout, { backgroundColor: colors.card, borderColor: colors.purple[300] }]} activeOpacity={0.85} onPress={() => playFeedback('tap')}>
          <Ionicons name="log-out-outline" size={18} color={colors.purple[600]} />
          <Text style={[styles.logoutText, { color: colors.purple[700] }]}>Log out</Text>
        </TouchableOpacity>
      </ScrollView>
        </Container>

      <BottomNav
        active="profile"
        onChange={(key) => {
          if (key === 'home') onGo('home');
          if (key === 'subjects') onGo('subjects');
          if (key === 'community') onGo('community');
          if (key === 'analytics') onGo('analytics');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  profileCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, margin: spacing.lg, borderRadius: radius.xl, padding: spacing.lg, borderWidth: 1, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.12, shadowRadius: 14, elevation: 5 },
  avatarWrap: { width: 66, height: 66, borderRadius: 33, borderWidth: 3, alignItems: 'center', justifyContent: 'center', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 14, elevation: 12 },
  avatarGrad: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center' },
  avatarInitial: { fontFamily: fonts.headingExtraBold, fontSize: 23, color: '#fff' },
  avatarOnline: { position: 'absolute', bottom: 2, right: 2, width: 14, height: 14, borderRadius: 7, backgroundColor: '#22C55E', borderWidth: 2.5 },
  name: { fontFamily: fonts.headingBold, fontSize: 17 },
  phone: { fontFamily: fonts.body, fontSize: 12, marginTop: 2 },
  batchPill: { alignSelf: 'flex-start', marginTop: 6, paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full },
  batchText: { fontFamily: fonts.headingBold, fontSize: 10 },
  menuCard: { marginHorizontal: spacing.lg, borderRadius: radius.xl, overflow: 'hidden', borderWidth: 1, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.12, shadowRadius: 14, elevation: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, padding: spacing.md },
  rowIcon: { width: 36, height: 36, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { flex: 1, fontFamily: fonts.headingSemi, fontSize: 13 },
  logout: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 7, marginHorizontal: spacing.lg, marginTop: spacing.lg, borderRadius: radius.lg, paddingVertical: 13, borderWidth: 1.5 },
  logoutText: { fontFamily: fonts.headingBold, fontSize: 14 },
});
