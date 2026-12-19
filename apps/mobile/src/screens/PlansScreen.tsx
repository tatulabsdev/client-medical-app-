import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { GlassButton } from '../components/GlassButton';
import { plans } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { Container } from '../components/Container';
import { playFeedback } from '../utils/feedback';

type Props = { onBack: () => void; onProfile: () => void };

export function PlansScreen({ onBack, onProfile }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Plans & Offers" showBack onBack={onBack} onProfile={onProfile} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 50 }}>
<Container maxWidth={1000}>
        <View style={styles.hero}>
          <Text style={[styles.heroTitle, { color: colors.navy }]}>Unlock every practical</Text>
          <Text style={[styles.heroSub, { color: colors.muted }]}>Client controls which questions are free. Paid questions unlock instantly.</Text>
        </View>
        <View style={styles.pad}>
          {plans.map((p) => {
            const featured = p.id === 'yearly';
            return (
              <View key={p.id} style={[styles.planCard, { backgroundColor: featured ? colors.purple[500] : colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
                {featured && (
                  <View style={[styles.ribbon, { backgroundColor: colors.coral[500] }]}>
                    <Text style={styles.ribbonText}>BEST VALUE · SAVE 45%</Text>
                  </View>
                )}
                <Text style={[styles.planName, { color: featured ? '#fff' : colors.navy }]}>{p.name}</Text>
                <View style={styles.priceRow}>
                  <Text style={[styles.price, { color: featured ? '#fff' : colors.purple[700] }]}>{p.price}</Text>
                  <Text style={[styles.period, { color: featured ? '#EDE9FE' : colors.muted }]}>{p.period}</Text>
                </View>
                {p.features.map((f) => (
                  <View key={f} style={styles.featureRow}>
                    <Ionicons name="checkmark-circle" size={16} color={featured ? '#C4B5FD' : colors.success} />
                    <Text style={[styles.featureText, { color: featured ? '#F5F3FF' : colors.navy }]}>{f}</Text>
                  </View>
                ))}
                <GlassButton label={p.id === 'free' ? 'Continue for free' : 'Buy plan'} variant={featured ? 'coral' : 'primary'} fullWidth onPress={() => playFeedback('success')} style={{ marginTop: spacing.lg }} />
              </View>
            );
          })}
          <View style={[styles.couponCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
            <Ionicons name="ticket-outline" size={20} color={colors.coral[600]} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.couponTitle, { color: colors.navy }]}>Have a coupon?</Text>
              <Text style={[styles.couponSub, { color: colors.muted }]}>Referral, single-use and progressive offers supported.</Text>
            </View>
            <GlassButton label="Apply" variant="coral" small onPress={() => playFeedback('tap')} />
          </View>
        </View>
        </Container>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: { padding: spacing.lg },
  heroTitle: { fontFamily: fonts.headingExtraBold, fontSize: 20 },
  heroSub: { fontFamily: fonts.body, fontSize: 12.5, marginTop: 4, lineHeight: 18 },
  pad: { paddingHorizontal: spacing.lg },
  planCard: { borderRadius: radius.xxl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.16, shadowRadius: 18, elevation: 8 },
  ribbon: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full, marginBottom: spacing.sm },
  ribbonText: { fontFamily: fonts.headingBold, fontSize: 9, color: '#fff', letterSpacing: 0.4 },
  planName: { fontFamily: fonts.headingBold, fontSize: 17 },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, marginVertical: spacing.sm },
  price: { fontFamily: fonts.headingExtraBold, fontSize: 26 },
  period: { fontFamily: fonts.body, fontSize: 12, marginBottom: 5 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  featureText: { fontFamily: fonts.body, fontSize: 12.5 },
  couponCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radius.xl, padding: spacing.md, marginTop: spacing.sm, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  couponTitle: { fontFamily: fonts.headingBold, fontSize: 13 },
  couponSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 2 },
});
