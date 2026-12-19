import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { plans } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onBack: () => void;
  onProfile: () => void;
};

export function PlansScreen({ onBack, onProfile }: Props) {
  return (
    <View style={styles.root}>
      <AppHeader title="Plans & Offers" showBack onBack={onBack} onProfile={onProfile} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Unlock every practical</Text>
          <Text style={styles.heroSub}>Client controls which questions are free. Paid questions unlock instantly.</Text>
        </View>

        <View style={styles.pad}>
          {plans.map((p) => {
            const featured = p.id === 'yearly';
            return (
              <View key={p.id} style={[styles.planCard, featured && styles.planFeatured]}>
                {featured && (
                  <View style={styles.ribbon}>
                    <Text style={styles.ribbonText}>BEST VALUE · SAVE 45%</Text>
                  </View>
                )}
                <Text style={[styles.planName, featured && { color: '#fff' }]}>{p.name}</Text>
                <View style={styles.priceRow}>
                  <Text style={[styles.price, featured && { color: '#fff' }]}>{p.price}</Text>
                  <Text style={[styles.period, featured && { color: '#EDE9FE' }]}>{p.period}</Text>
                </View>
                {p.features.map((f) => (
                  <View key={f} style={styles.featureRow}>
                    <Ionicons name="checkmark-circle" size={16} color={featured ? '#C4B5FD' : colors.success} />
                    <Text style={[styles.featureText, featured && { color: '#F5F3FF' }]}>{f}</Text>
                  </View>
                ))}
                <TouchableOpacity
                  style={[styles.planBtn, featured && { backgroundColor: '#fff' }]}
                  activeOpacity={0.88}
                  onPress={() => playFeedback('success')}
                >
                  <Text style={[styles.planBtnText, featured && { color: colors.purple[700] }]}>
                    {p.id === 'free' ? 'Continue for free' : 'Buy plan'}
                  </Text>
                </TouchableOpacity>
              </View>
            );
          })}

          <View style={styles.couponCard}>
            <Ionicons name="ticket-outline" size={20} color={colors.coral[500]} />
            <View style={{ flex: 1 }}>
              <Text style={styles.couponTitle}>Have a coupon?</Text>
              <Text style={styles.couponSub}>Referral, single-use and progressive offers supported.</Text>
            </View>
            <TouchableOpacity style={styles.applyBtn} activeOpacity={0.85} onPress={() => playFeedback('tap')}>
              <Text style={styles.applyText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  hero: { padding: spacing.lg },
  heroTitle: { fontFamily: fonts.headingExtraBold, fontSize: 20, color: colors.purple[900] },
  heroSub: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 4, lineHeight: 18 },
  pad: { paddingHorizontal: spacing.lg },
  planCard: {
    backgroundColor: colors.white,
    borderRadius: radius.xxl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  planFeatured: { backgroundColor: colors.purple[500], ...shadow.floating },
  ribbon: {
    alignSelf: 'flex-start',
    backgroundColor: colors.coral[500],
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: radius.full,
    marginBottom: spacing.sm,
  },
  ribbonText: { fontFamily: fonts.headingBold, fontSize: 9, color: '#fff', letterSpacing: 0.4 },
  planName: { fontFamily: fonts.headingBold, fontSize: 17, color: colors.purple[900] },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 4, marginVertical: spacing.sm },
  price: { fontFamily: fonts.headingExtraBold, fontSize: 26, color: colors.purple[700] },
  period: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginBottom: 5 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6 },
  featureText: { fontFamily: fonts.body, fontSize: 12, color: colors.navy },
  planBtn: {
    marginTop: spacing.lg,
    backgroundColor: colors.purple[500],
    borderRadius: radius.lg,
    paddingVertical: 13,
    alignItems: 'center',
  },
  planBtnText: { fontFamily: fonts.headingBold, fontSize: 14, color: '#fff' },
  couponCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    marginTop: spacing.sm,
    ...shadow.card,
  },
  couponTitle: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  couponSub: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 2 },
  applyBtn: { backgroundColor: colors.coral[500], paddingHorizontal: spacing.md, paddingVertical: 8, borderRadius: radius.full },
  applyText: { fontFamily: fonts.headingSemi, fontSize: 12, color: '#fff' },
});
