import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { GlassButton } from '../components/GlassButton';
import { purchasesList, userProfile } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { Container } from '../components/Container';

type Props = { onBack: () => void; onGoPlans: () => void; onProfile: () => void };

export function PurchasesScreen({ onBack, onGoPlans, onProfile }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="My Purchases & Offers" showBack onBack={onBack} onProfile={onProfile} onBuy={onGoPlans} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 50 }}>
<Container maxWidth={820}>
        <View style={styles.hero}>
          <Text style={[styles.title, { color: colors.navy }]}>Purchases, plans & coupons</Text>
          <Text style={[styles.sub, { color: colors.muted }]}>Manage membership validity, offers and referral coupons.</Text>
        </View>
        <View style={styles.pad}>
          <View style={[styles.currentCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
            <View style={styles.currentTop}>
              <View>
                <Text style={[styles.currentLabel, { color: colors.muted }]}>Current plan</Text>
                <Text style={[styles.currentName, { color: colors.navy }]}>{userProfile.plan}</Text>
              </View>
              <View style={[styles.activePill, { backgroundColor: colors.success + '22' }]}><Text style={[styles.activeText, { color: colors.success }]}>ACTIVE</Text></View>
            </View>
            <Text style={[styles.currentSub, { color: colors.muted }]}>{userProfile.validTill}</Text>
            <GlassButton label="View Plans & Upgrade" icon="diamond" variant="primary" fullWidth onPress={onGoPlans} style={{ marginTop: spacing.md }} />
          </View>
          <Text style={[styles.section, { color: colors.navy }]}>Purchase history & coupons</Text>
          {purchasesList.map((p) => (
            <View key={p.id} style={[styles.itemCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.itemLabel, { color: colors.navy }]}>{p.label}</Text>
                <Text style={[styles.itemSub, { color: colors.muted }]}>{p.date}</Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={[styles.itemAmount, { color: colors.purple[700] }]}>{p.amount}</Text>
                <Text style={[styles.itemStatus, { color: colors.coral[500] }]}>{p.status}</Text>
              </View>
            </View>
          ))}
        </View>
        </Container>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 20 },
  sub: { fontFamily: fonts.body, fontSize: 12, marginTop: 3 },
  pad: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  currentCard: { borderRadius: radius.xl, padding: spacing.lg, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  currentTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  currentLabel: { fontFamily: fonts.body, fontSize: 11 },
  currentName: { fontFamily: fonts.headingBold, fontSize: 18, marginTop: 2 },
  activePill: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: radius.full },
  activeText: { fontFamily: fonts.headingBold, fontSize: 10 },
  currentSub: { fontFamily: fonts.body, fontSize: 12, marginTop: 6 },
  section: { fontFamily: fonts.headingBold, fontSize: 15, marginTop: spacing.xl, marginBottom: spacing.sm },
  itemCard: { flexDirection: 'row', alignItems: 'center', borderRadius: radius.xl, padding: spacing.md, marginBottom: spacing.sm, borderWidth: 1, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 3 },
  itemLabel: { fontFamily: fonts.headingBold, fontSize: 13 },
  itemSub: { fontFamily: fonts.body, fontSize: 11, marginTop: 2 },
  itemAmount: { fontFamily: fonts.headingBold, fontSize: 14 },
  itemStatus: { fontFamily: fonts.headingSemi, fontSize: 10, marginTop: 2 },
});
