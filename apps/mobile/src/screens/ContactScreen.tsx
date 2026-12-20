import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { useTheme, fonts, radius, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = { onBack: () => void; onProfile: () => void; onBuy: () => void };

const CHANNELS = [
  { icon: 'logo-whatsapp', label: 'WhatsApp support', sub: 'Replies within a few hours', url: 'https://wa.me/910000000000', color: '#16A34A' },
  { icon: 'mail', label: 'Email us', sub: 'support@mbbsstudy.app', url: 'mailto:support@mbbsstudy.app', color: '#7C3AED' },
  { icon: 'call', label: 'Call us', sub: 'Mon–Sat · 10am – 7pm', url: 'tel:+910000000000', color: '#0284C7' },
  { icon: 'bug', label: 'Report a wrong answer', sub: 'Use the Report button on any question', url: '', color: '#EA5E3B' },
] as const;

export function ContactScreen({ onBack, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <AppHeader title="Contact us" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        <Container maxWidth={640}>
          <Reveal><Text style={[styles.h, { color: colors.navy }]}>How can we help?</Text><Text style={[styles.s, { color: colors.muted }]}>Pick a channel — a real person reads every message.</Text></Reveal>
          {CHANNELS.map((c, i) => (
            <Reveal key={c.label} delay={80 + i * 70}>
              <TouchableOpacity activeOpacity={0.85} onPress={() => { playFeedback('tap'); if (c.url) Linking.openURL(c.url).catch(() => {}); }} style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
                <View style={[styles.icon, { backgroundColor: c.color + '1F' }]}><Ionicons name={c.icon as any} size={22} color={c.color} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.l, { color: colors.navy }]}>{c.label}</Text>
                  <Text style={[styles.ss, { color: colors.muted }]}>{c.sub}</Text>
                </View>
                <Ionicons name="chevron-forward" size={17} color={colors.muted} />
              </TouchableOpacity>
            </Reveal>
          ))}
        </Container>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  h: { fontFamily: fonts.headingExtraBold, fontSize: 22, paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  s: { fontFamily: fonts.body, fontSize: 13, paddingHorizontal: spacing.lg, marginTop: 4, marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, marginHorizontal: spacing.lg, marginTop: spacing.md, padding: 15, borderRadius: radius.xl, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.08, shadowRadius: 12, elevation: 3 },
  icon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  l: { fontFamily: fonts.headingSemi, fontSize: 14 },
  ss: { fontFamily: fonts.body, fontSize: 12, marginTop: 1 },
});
