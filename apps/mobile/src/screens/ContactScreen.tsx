import React from 'react';
import { Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { Container } from '../components/Container';
import { Glass } from '../components/Glass';
import { Reveal } from '../components/Reveal';
import { useTheme, fonts, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = { onBack: () => void; onProfile: () => void; onBuy: () => void };

// Replace these with the real values before launch.
const SUPPORT_EMAIL = 'support@mbbsstudy.app';
const CHANNEL_URL = 'https://whatsapp.com/channel/REPLACE_WITH_CHANNEL_ID';

export function ContactScreen({ onBack, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  const open = (url: string) => { playFeedback('tap'); Linking.openURL(url).catch(() => {}); };
  return (
    <View style={{ flex: 1 }}>
      <AppHeader title="Contact us" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        <Container maxWidth={640}>
          <Reveal>
            <Text style={[styles.h, { color: colors.navy }]}>We’re here to help</Text>
            <Text style={[styles.s, { color: colors.muted }]}>Email is the best way to reach us. We reply as soon as we can.</Text>
          </Reveal>
          <Reveal delay={80}>
            <TouchableOpacity activeOpacity={0.88} onPress={() => open(`mailto:${SUPPORT_EMAIL}`)}>
              <Glass rounded={22} style={styles.row}>
                <View style={[styles.icon, { backgroundColor: colors.purple[50] }]}><Ionicons name="mail" size={22} color={colors.purple[600]} /></View>
                <View style={{ flex: 1 }}><Text style={[styles.l, { color: colors.navy }]}>Email support</Text><Text style={[styles.ss, { color: colors.muted }]}>{SUPPORT_EMAIL}</Text></View>
                <Ionicons name="chevron-forward" size={17} color={colors.muted} />
              </Glass>
            </TouchableOpacity>
          </Reveal>
          <Reveal delay={150}>
            <TouchableOpacity activeOpacity={0.88} onPress={() => open(CHANNEL_URL)}>
              <Glass rounded={22} style={styles.row}>
                <View style={[styles.icon, { backgroundColor: '#16A34A1F' }]}><Ionicons name="megaphone" size={22} color="#16A34A" /></View>
                <View style={{ flex: 1 }}><Text style={[styles.l, { color: colors.navy }]}>Join our WhatsApp channel</Text><Text style={[styles.ss, { color: colors.muted }]}>Updates, new question sets and exam tips. We post when we can.</Text></View>
                <Ionicons name="open-outline" size={17} color={colors.muted} />
              </Glass>
            </TouchableOpacity>
          </Reveal>
          <Reveal delay={220}>
            <Text style={[styles.note, { color: colors.muted }]}>Spotted a wrong answer? Open the question and tap “Report a problem” at the bottom.</Text>
          </Reveal>
        </Container>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  h: { fontFamily: fonts.headingExtraBold, fontSize: 22, paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  s: { fontFamily: fonts.body, fontSize: 13, paddingHorizontal: spacing.lg, marginTop: 4, marginBottom: 6, lineHeight: 19 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, marginHorizontal: spacing.lg, marginTop: spacing.md, padding: 16 },
  icon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  l: { fontFamily: fonts.headingSemi, fontSize: 14.5 },
  ss: { fontFamily: fonts.body, fontSize: 12, marginTop: 2, lineHeight: 17 },
  note: { fontFamily: fonts.body, fontSize: 12.5, textAlign: 'center', paddingHorizontal: 30, marginTop: 24, lineHeight: 19 },
});
