import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, fonts, radius, spacing } from '../theme';
import { GlassButton } from './GlassButton';
import { playFeedback } from '../utils/feedback';

export function OfferBanner({ onPress }: { onPress?: () => void }) {
  const [visible, setVisible] = useState(true);
  const { colors, isDark } = useTheme();
  if (!visible) return null;

  return (
    <View style={styles.wrap}>
      <LinearGradient
        colors={isDark ? ['#3A1E18', '#4E271E', '#5E2D20'] : ['#FFF2ED', '#FFE4DA', '#FFD2BF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.left}>
          <View style={[styles.badge, { backgroundColor: colors.card }]}>
            <Ionicons name="pricetag" size={11} color={colors.coral[500]} />
            <Text style={[styles.badgeText, { color: colors.coral[600] }]}>LIMITED TIME</Text>
          </View>
          <Text style={[styles.title, { color: colors.navy }]}>Get 30% off all subjects</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>Unlock all practical questions · Ends in 2 days</Text>
          <GlassButton label="View Offers" icon="arrow-forward" variant="coral" small onPress={() => onPress?.()} style={{ alignSelf: 'flex-start' }} />
        </View>
        <TouchableOpacity
          style={[styles.close, { backgroundColor: colors.card }]}
          onPress={() => { playFeedback('tap'); setVisible(false); }}
          activeOpacity={0.75}
        >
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
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full, marginBottom: 8 },
  badgeText: { fontFamily: fonts.headingBold, fontSize: 9, letterSpacing: 0.5 },
  title: { fontFamily: fonts.headingBold, fontSize: 16, marginBottom: 4 },
  subtitle: { fontFamily: fonts.body, fontSize: 12, marginBottom: spacing.md },
  close: { position: 'absolute', top: spacing.md, right: spacing.md, width: 28, height: 28, alignItems: 'center', justifyContent: 'center', borderRadius: radius.full },
});
