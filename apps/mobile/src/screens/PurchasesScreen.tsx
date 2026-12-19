import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { purchasesList, userProfile } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onBack: () => void;
  onGoPlans: () => void;
  onProfile: () => void;
};

export function PurchasesScreen({ onBack, onGoPlans, onProfile }: Props) {
  return (
    <View style={styles.root}>
      <AppHeader title="My Purchases & Offers" showBack onBack={onBack} onProfile={onProfile} onBuy={onGoPlans} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>
        <View style={styles.hero}>
          <Text style={styles.title}>Purchases, plans & coupons</Text>
          <Text style={styles.sub}>Manage membership validity, offers and referral coupons.</Text>
        </View>

        <View style={styles.pad}>
          <View style={styles.currentCard}>
            <View style={styles.currentTop}>
              <View>
                <Text style={styles.currentLabel}>Current plan</Text>
                <Text style={styles.currentName}>{userProfile.plan}</Text>
              </View>
              <View style={styles.activePill}><Text style={styles.activeText}>ACTIVE</Text></View>
            </View>
            <Text style={styles.currentSub}>{userProfile.validTill}</Text>
            <TouchableOpacity style={styles.upgradeBtn} activeOpacity={0.88} onPress={() => { playFeedback('tap'); onGoPlans(); }}>
              <Ionicons name="diamond" size={14} color="#fff" />
              <Text style={styles.upgradeText}>View Plans & Upgrade</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.section}>Purchase history & coupons</Text>
          {purchasesList.map((p) => (
            <View key={p.id} style={styles.itemCard}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemLabel}>{p.label}</Text>
                <Text style={styles.itemSub}>{p.date}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.itemAmount}>{p.amount}</Text>
                <Text style={styles.itemStatus}>{p.status}</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 20, color: colors.purple[900] },
  sub: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 3 },
  pad: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  currentCard: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    ...shadow.card,
  },
  currentTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  currentLabel: { fontFamily: fonts.body, fontSize: 11, color: colors.muted },
  currentName: { fontFamily: fonts.headingBold, fontSize: 18, color: colors.purple[900], marginTop: 2 },
  activePill: { backgroundColor: '#ECFDF5', paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  activeText: { fontFamily: fonts.headingBold, fontSize: 10, color: '#059669' },
  currentSub: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 6 },
  upgradeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: spacing.md,
    backgroundColor: colors.purple[500],
    borderRadius: radius.lg,
    paddingVertical: 12,
  },
  upgradeText: { fontFamily: fonts.headingSemi, fontSize: 13, color: '#fff' },
  section: { fontFamily: fonts.headingBold, fontSize: 15, color: colors.purple[900], marginTop: spacing.xl, marginBottom: spacing.sm },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadow.card,
  },
  itemLabel: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  itemSub: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 2 },
  itemAmount: { fontFamily: fonts.headingBold, fontSize: 14, color: colors.purple[700] },
  itemStatus: { fontFamily: fonts.bodyMedium, fontSize: 10, color: colors.coral[500], marginTop: 2 },
});
