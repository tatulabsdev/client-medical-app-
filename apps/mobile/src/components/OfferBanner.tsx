import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, spacing } from '../theme';

export function OfferBanner() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <View style={styles.wrap}>
      <LinearGradient
        colors={['#FDEDE7', '#FCD9C2', '#FCC5B4']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.left}>
          <View style={styles.badge}>
            <Ionicons name="pricetag" size={11} color={colors.coral[600]} />
            <Text style={styles.badgeText}>LIMITED TIME</Text>
          </View>
          <Text style={styles.title}>Get 30% off all subjects</Text>
          <Text style={styles.subtitle}>Unlock all practical questions · Ends in 2 days</Text>
          <TouchableOpacity style={styles.cta} activeOpacity={0.85}>
            <Text style={styles.ctaText}>View Offers</Text>
            <Ionicons name="arrow-forward" size={13} color={colors.white} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.close} onPress={() => setVisible(false)} activeOpacity={0.7}>
          <Ionicons name="close" size={16} color={colors.coral[600]} />
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: spacing.lg, marginTop: spacing.md },
  gradient: { borderRadius: radius.xl, padding: spacing.lg, paddingRight: spacing.xxl, overflow: 'hidden' },
  left: { flex: 1 },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start',
    backgroundColor: colors.white,
    paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full, marginBottom: 8,
  },
  badgeText: { fontFamily: fonts.headingSemi, fontSize: 9, color: colors.coral[600], letterSpacing: 0.5 },
  title: { fontFamily: fonts.headingBold, fontSize: 16, color: colors.navy, marginBottom: 4 },
  subtitle: { fontFamily: fonts.body, fontSize: 12, color: colors.navy, opacity: 0.7, marginBottom: spacing.md },
  cta: {
    flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start',
    backgroundColor: colors.coral[500],
    paddingHorizontal: spacing.md, paddingVertical: 8, borderRadius: radius.full,
  },
  ctaText: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.white },
  close: {
    position: 'absolute', top: spacing.md, right: spacing.md,
    width: 28, height: 28, alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.white, borderRadius: radius.full, opacity: 0.9,
  },
});
