import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { YearTabBar } from '../components/YearTabBar';
import { OfferBanner } from '../components/OfferBanner';
import { StreakCard } from '../components/StreakCard';
import { ExamCountdown } from '../components/ExamCountdown';
import { TopicOfDay } from '../components/TopicOfDay';
import { SubjectAccordion } from '../components/SubjectAccordion';
import { Container } from '../components/Container';
import { Glass } from '../components/Glass';
import { PressableScale } from '../components/PressableScale';
import { Reveal } from '../components/Reveal';
import { Grid } from '../components/Grid';
import { subjectsByYear, years, Subject } from '../data/mock';
import { useShell } from '../context/ShellContext';
import { useResponsive } from '../utils/useResponsive';
import { useTheme, fonts, radius, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onOpenSubject: (subject: Subject, category?: string) => void;
  onGo: (screen: string) => void;
};

const QUICK = [
  { key: 'focus', label: 'Focus', sub: 'Timer & no distractions', icon: 'timer-outline', color: '#7C3AED', bg: '#F1ECFF' },
  { key: 'reminders', label: 'Reminders', sub: 'Study & break alerts', icon: 'alarm-outline', color: '#0284C7', bg: '#E0F2FE' },
  { key: 'bookmarks', label: 'Bookmarks', sub: 'Saved questions', icon: 'bookmark-outline', color: '#EA5E3B', bg: '#FFF2ED' },
];

export function HomeScreen({ onOpenSubject, onGo }: Props) {
  const { colors, isDark } = useTheme();
  const { user } = useShell();
  const { isDesktop, isMobile, subjectCols } = useResponsive();
  const [yearId, setYearId] = useState(user.yearId);
  const subjects = subjectsByYear[yearId] ?? [];
  const currentYear = years.find((y) => y.id === yearId);

  return (
    <View style={[styles.root, { backgroundColor: 'transparent' }]}>
      <AppHeader title="MBBS Study" onProfile={() => onGo('profile')} onBuy={() => onGo('plans')} />
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 130 }} showsVerticalScrollIndicator={false}>
        <Container maxWidth={1100}>
          {/* greeting + Buy (phones: Buy lives here, as the client sketched) */}
          <View style={styles.greetRow}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.hi, { color: colors.navy }]} numberOfLines={1}>Hi, {user.name.split(' ')[0]}</Text>
              <Text style={[styles.hiSub, { color: colors.muted }]}>Let’s make today count.</Text>
            </View>
            {isMobile && (
              <TouchableOpacity activeOpacity={0.9} onPress={() => { playFeedback('tap'); onGo('plans'); }} style={styles.buyShadow}>
                <LinearGradient colors={['#B39DFF', '#7C3AED', '#5B21B6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.buy}>
                  <Ionicons name="diamond" size={13} color="#fff" />
                  <Text style={styles.buyText}>Buy</Text>
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>

          <Reveal><ExamCountdown /></Reveal>

          <Reveal delay={60}><View style={{ marginTop: 14 }}><YearTabBar selectedYearId={yearId} registeredYearId={user.yearId} onSelect={setYearId} /></View></Reveal>

          <Reveal delay={120}><OfferBanner onPress={() => onGo('plans')} /></Reveal>
          <Reveal delay={180}><StreakCard /></Reveal>
          <Reveal delay={240}><TopicOfDay key={yearId} yearId={yearId} onOpen={onOpenSubject} /></Reveal>

          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.navy }]}>Quick access</Text>
          </View>
          <View style={{ paddingHorizontal: spacing.lg }}>
            <Grid cols={3} gap={spacing.sm}>
              {QUICK.map((t) => (
                <PressableScale key={t.key} onPress={() => onGo(t.key)}>
                  <Glass rounded={22} style={styles.tile}>
                    <View style={[styles.tileIcon, { backgroundColor: isDark ? colors.cardAlt : t.bg }]}><Ionicons name={t.icon as any} size={22} color={t.color} /></View>
                    <Text style={[styles.tileLabel, { color: colors.navy }]}>{t.label}</Text>
                    {!isMobile && <Text style={[styles.tileSub, { color: colors.muted }]}>{t.sub}</Text>}
                  </Glass>
                </PressableScale>
              ))}
            </Grid>
          </View>

          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.navy }]}>{currentYear?.name} subjects</Text>
            <Text style={[styles.hint, { color: colors.muted }]}>Tap to open</Text>
          </View>
          <View style={styles.list}>
            {subjectCols > 1 && isDesktop ? (
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'flex-start' }}>
                {[0, 1].map((col) => (
                  <View key={col} style={{ flex: 1 }}>
                    {subjects.filter((_, i) => i % 2 === col).map((s, i) => <SubjectAccordion key={s.id} subject={s} index={i} onOpen={onOpenSubject} />)}
                  </View>
                ))}
              </View>
            ) : (
              subjects.map((s, i) => <SubjectAccordion key={s.id} subject={s} index={i} onOpen={onOpenSubject} />)
            )}
          </View>
        </Container>
      </ScrollView>
      <BottomNav active="home" onChange={(k) => onGo(k)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  greetRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  hi: { fontFamily: fonts.headingExtraBold, fontSize: 25 },
  hiSub: { fontFamily: fonts.body, fontSize: 13, marginTop: 1 },
  buyShadow: { shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 14, elevation: 8, borderRadius: 99 },
  buy: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 18, height: 42, borderRadius: 99 },
  buyText: { fontFamily: fonts.headingBold, fontSize: 14, color: '#fff' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, marginTop: 24, marginBottom: 12 },
  sectionTitle: { fontFamily: fonts.headingBold, fontSize: 17 },
  hint: { fontFamily: fonts.bodyMedium, fontSize: 12 },
  tile: { alignItems: 'center', paddingVertical: 16, paddingHorizontal: 8 },
  tileIcon: { width: 46, height: 46, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  tileLabel: { fontFamily: fonts.headingBold, fontSize: 12.5, textAlign: 'center' },
  tileSub: { fontFamily: fonts.body, fontSize: 11, marginTop: 2, textAlign: 'center' },
  list: { paddingHorizontal: spacing.lg },
});
