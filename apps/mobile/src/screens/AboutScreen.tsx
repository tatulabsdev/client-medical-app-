import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { AppHeader } from '../components/AppHeader';
import { Container } from '../components/Container';
import { Glass } from '../components/Glass';
import { Reveal } from '../components/Reveal';
import { useTheme, fonts, spacing } from '../theme';

type Props = { onBack: () => void; onProfile: () => void; onBuy: () => void };

const INSIDE = [
  { icon: 'search', t: 'Spotters', d: 'Bones, specimens, slides and instruments with key points.' },
  { icon: 'clipboard', t: 'OSCE / OSPE', d: 'Step by step stations with marking schemes.' },
  { icon: 'document-text', t: 'Case performa & certificates', d: 'Formats examiners expect.' },
  { icon: 'flash', t: 'Must master / exam essentials', d: 'The short list that decides your marks.' },
];

export function AboutScreen({ onBack, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1 }}>
      <AppHeader title="About us" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        <Container maxWidth={680}>
          <Reveal>
            <LinearGradient colors={['#2E1065', '#5B21B6', '#7C3AED']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.hero}>
              <View style={styles.logo}><Ionicons name="medkit" size={30} color="#fff" /></View>
              <Text style={styles.heroTitle}>MBBS Study</Text>
              <Text style={styles.heroSub}>Practical exam preparation for every year of MBBS.</Text>
            </LinearGradient>
          </Reveal>
          <Reveal delay={80}>
            <Glass rounded={24} style={styles.card}>
              <Text style={[styles.h, { color: colors.navy }]}>Why we built it</Text>
              <Text style={[styles.p, { color: colors.muted }]}>Practical exams reward students who can identify, explain and perform under time pressure. Most material is scattered across notes and books. MBBS Study keeps spotters, OSCE stations, instruments and exam essentials in one organised place, year by year.</Text>
            </Glass>
          </Reveal>
          <Text style={[styles.group, { color: colors.muted }]}>WHAT’S INSIDE</Text>
          {INSIDE.map((x, i) => (
            <Reveal key={x.t} delay={140 + i * 60}>
              <Glass rounded={20} style={styles.row}>
                <View style={[styles.ico, { backgroundColor: colors.purple[50] }]}><Ionicons name={x.icon as any} size={20} color={colors.purple[600]} /></View>
                <View style={{ flex: 1 }}><Text style={[styles.rt, { color: colors.navy }]}>{x.t}</Text><Text style={[styles.rd, { color: colors.muted }]}>{x.d}</Text></View>
              </Glass>
            </Reveal>
          ))}
          <Reveal delay={420}>
            <Glass rounded={24} style={styles.card}>
              <Text style={[styles.h, { color: colors.navy }]}>Who it’s for</Text>
              <Text style={[styles.p, { color: colors.muted }]}>First year to final year MBBS students preparing for internal assessments and university practicals.</Text>
              <Text style={[styles.h, { color: colors.navy, marginTop: 16 }]}>A note on study help</Text>
              <Text style={[styles.p, { color: colors.muted }]}>This app supports your learning. It does not replace your textbooks, teachers or clinical postings.</Text>
            </Glass>
          </Reveal>
          <Text style={[styles.version, { color: colors.muted }]}>Version 1.0 · Terms of use · Privacy policy · Refund policy</Text>
        </Container>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  hero: { margin: spacing.lg, borderRadius: 28, padding: 28, alignItems: 'center' },
  logo: { width: 64, height: 64, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' },
  heroTitle: { fontFamily: fonts.headingExtraBold, fontSize: 26, color: '#fff', marginTop: 14 },
  heroSub: { fontFamily: fonts.body, fontSize: 13.5, color: '#DDD6FE', textAlign: 'center', marginTop: 4 },
  card: { marginHorizontal: spacing.lg, marginBottom: spacing.md, padding: 18 },
  h: { fontFamily: fonts.headingBold, fontSize: 15.5, marginBottom: 6 },
  p: { fontFamily: fonts.body, fontSize: 13.5, lineHeight: 21 },
  group: { fontFamily: fonts.bodyBold, fontSize: 10.5, letterSpacing: 1.2, paddingHorizontal: spacing.lg, marginTop: 8, marginBottom: 10 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14, marginHorizontal: spacing.lg, marginBottom: 10 },
  ico: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  rt: { fontFamily: fonts.headingSemi, fontSize: 14 },
  rd: { fontFamily: fonts.body, fontSize: 12, marginTop: 2 },
  version: { fontFamily: fonts.bodyMedium, fontSize: 11.5, textAlign: 'center', marginTop: 12, paddingHorizontal: 20 },
});
