import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { Container } from '../components/Container';
import { Glass } from '../components/Glass';
import { Reveal } from '../components/Reveal';
import { useTheme, fonts, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = { onBack: () => void; onProfile: () => void; onBuy: () => void; onContact: () => void };

const FAQ: { q: string; a: string }[] = [
  { q: 'How do I change my mobile number or email?', a: 'These can’t be edited in the app, to keep accounts secure. Email us from your registered address with the new details and we will update it for you.' },
  { q: 'Can I change my registered year?', a: 'Yes. Open your profile and pick the new year, then save. Your name, college and contact details stay fixed.' },
  { q: 'What if I cancel my subscription? Do I get a refund?', a: 'You keep access until your plan ends. Refunds follow our refund policy, which is shared at the time of purchase. Email us with your payment details for any request.' },
  { q: 'How long is my plan valid?', a: 'The validity of each plan is shown on the Plans page and in your profile under Plan & membership.' },
  { q: 'How many devices can I use?', a: 'One account works on up to two devices. If you reach the limit, log out of one device first.' },
  { q: 'I forgot my password. What now?', a: 'Use biometrics if you enabled it. Otherwise email us from your registered address and we will help you reset it.' },
  { q: 'I found a wrong answer or image.', a: 'Open the question, scroll to the bottom and tap “Report a problem”. We review every report.' },
  { q: 'Why can’t I take screenshots?', a: 'Paid content is protected. Every page also carries your name and ID so shared copies can be traced.' },
  { q: 'How do I delete my account?', a: 'Open your profile, scroll to the bottom and open Privacy & data. Deleting removes all progress and cannot be undone.' },
];

export function FaqScreen({ onBack, onProfile, onBuy, onContact }: Props) {
  const { colors } = useTheme();
  const [open, setOpen] = useState<number | null>(0);
  return (
    <View style={{ flex: 1 }}>
      <AppHeader title="FAQs" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        <Container maxWidth={680}>
          <Text style={[styles.h, { color: colors.navy }]}>Quick answers</Text>
          {FAQ.map((f, i) => (
            <Reveal key={f.q} delay={i * 40}>
              <Glass rounded={20} style={styles.item}>
                <TouchableOpacity activeOpacity={0.85} onPress={() => { playFeedback('tap'); setOpen(open === i ? null : i); }} style={styles.head}>
                  <Text style={[styles.q, { color: colors.navy }]}>{f.q}</Text>
                  <Ionicons name={open === i ? 'remove-circle-outline' : 'add-circle-outline'} size={22} color={colors.purple[500]} />
                </TouchableOpacity>
                {open === i && <Reveal><Text style={[styles.a, { color: colors.muted }]}>{f.a}</Text></Reveal>}
              </Glass>
            </Reveal>
          ))}
          <TouchableOpacity onPress={onContact} style={{ alignSelf: 'center', marginTop: 16, padding: 10 }}>
            <Text style={[styles.more, { color: colors.muted }]}>Still stuck? <Text style={{ color: colors.purple[600], fontFamily: fonts.headingBold }}>Contact us</Text></Text>
          </TouchableOpacity>
        </Container>
      </ScrollView>
    </View>
  );
}
const styles = StyleSheet.create({
  h: { fontFamily: fonts.headingExtraBold, fontSize: 21, paddingHorizontal: spacing.lg, paddingTop: spacing.lg, paddingBottom: 12 },
  item: { marginHorizontal: spacing.lg, marginBottom: 10 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16 },
  q: { flex: 1, fontFamily: fonts.headingSemi, fontSize: 14, lineHeight: 20 },
  a: { fontFamily: fonts.body, fontSize: 13.5, lineHeight: 21, paddingHorizontal: 16, paddingBottom: 16 },
  more: { fontFamily: fonts.bodyMedium, fontSize: 13 },
});
