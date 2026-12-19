import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, fonts, radius, spacing } from '../theme';
import { useShell } from '../context/ShellContext';
import { useResponsive } from '../utils/useResponsive';
import { playFeedback } from '../utils/feedback';
import { userProfile } from '../data/mock';

type Props = {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  onProfile?: () => void;
  onBuy?: () => void;
};

export function AppHeader({ title = 'MBBS Study', showBack, onBack, onProfile, onBuy }: Props) {
  const insets = useSafeAreaInsets();
  const { colors, isDark, toggle } = useTheme();
  const { toggleSidebar } = useShell();
  const { isDesktop } = useResponsive();

  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 10, backgroundColor: colors.card, borderBottomColor: colors.border }]}>
      <View style={styles.row}>
        <View style={styles.left}>
          {showBack ? (
            <TouchableOpacity
              style={[styles.iconBtn, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}
              onPress={() => { playFeedback('tap'); onBack?.(); }}
              activeOpacity={0.78}
            >
              <Ionicons name="arrow-back" size={20} color={colors.navy} />
            </TouchableOpacity>
          ) : !isDesktop ? (
            <TouchableOpacity
              style={[styles.iconBtn, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}
              onPress={() => { playFeedback('tap'); toggleSidebar(); }}
              activeOpacity={0.78}
            >
              <Ionicons name="menu" size={21} color={colors.navy} />
            </TouchableOpacity>
          ) : (
            <View style={{ width: 34, height: 34 }} />
          )}

          <TouchableOpacity
            style={[styles.avatarWrap, { borderColor: colors.card, shadowColor: colors.shadow }]}
            activeOpacity={0.88}
            onPress={() => { playFeedback('tap'); onProfile?.(); }}
          >
            <LinearGradient colors={['#A78BFA', '#7C3AED', '#5B21B6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.avatarGrad}>
              <Text style={styles.avatarInitial}>{userProfile.avatarInitial}</Text>
            </LinearGradient>
            <View style={[styles.onlineDot, { borderColor: colors.card }]} />
          </TouchableOpacity>
        </View>

        <View style={styles.center}>
          <View style={styles.logoBox}>
            <View style={[styles.crossH, { backgroundColor: colors.purple[500] }]} />
            <View style={[styles.crossV, { backgroundColor: colors.purple[500] }]} />
            <View style={[styles.crossCoral, { backgroundColor: colors.coral[500] }]} />
          </View>
          <Text style={[styles.title, { color: colors.navy }]} numberOfLines={1}>{title}</Text>
        </View>

        <View style={styles.right}>
          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}
            activeOpacity={0.78}
            onPress={() => { playFeedback('tap'); toggle(); }}
          >
            <Ionicons name={isDark ? 'sunny' : 'moon'} size={18} color={isDark ? '#FBBF24' : colors.purple[600]} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.iconBtn, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}
            activeOpacity={0.78}
            onPress={() => playFeedback('tap')}
          >
            <Ionicons name="notifications-outline" size={19} color={colors.navy} />
            <View style={[styles.bellBadge, { backgroundColor: colors.coral[500] }]} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.buyWrap, { shadowColor: colors.shadow }]}
            activeOpacity={0.9}
            onPress={() => { playFeedback('tap'); onBuy?.(); }}
          >
            <LinearGradient colors={['#B39DFF', '#7C3AED', '#5B21B6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.buyPill}>
              <View style={styles.buyShine} />
              <View style={styles.buyBorder} />
              <Ionicons name="diamond" size={10} color="#fff" />
              <Text style={styles.buyText}>Buy</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: spacing.md, paddingBottom: spacing.md, borderBottomWidth: 1 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  left: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  iconBtn: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: radius.full, borderWidth: 1 },
  avatarWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.38,
    shadowRadius: 10,
    elevation: 10,
  },
  avatarGrad: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  avatarInitial: { fontFamily: fonts.headingExtraBold, fontSize: 16, color: '#FFFFFF' },
  onlineDot: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#22C55E',
    borderWidth: 2,
  },
  center: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, justifyContent: 'center' },
  logoBox: { width: 24, height: 24, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  crossH: { position: 'absolute', width: 18, height: 6, borderRadius: 2 },
  crossV: { position: 'absolute', width: 6, height: 18, borderRadius: 2 },
  crossCoral: { position: 'absolute', bottom: 0, right: 0, width: 5, height: 5, borderRadius: 3 },
  title: { fontFamily: fonts.headingBold, fontSize: 14.5, maxWidth: 116 },
  bellBadge: { position: 'absolute', top: 6, right: 6, width: 8, height: 8, borderRadius: 4 },
  buyWrap: { borderRadius: radius.full, overflow: 'hidden', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.3, shadowRadius: 14, elevation: 8 },
  buyPill: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 11, paddingVertical: 7, borderRadius: radius.full, overflow: 'hidden' },
  buyShine: { position: 'absolute', top: 0, left: 0, right: 0, height: '48%', backgroundColor: 'rgba(255,255,255,0.28)' },
  buyBorder: { ...StyleSheet.absoluteFillObject, borderRadius: radius.full, borderWidth: 1, borderColor: 'rgba(255,255,255,0.55)' },
  buyText: { fontFamily: fonts.headingBold, fontSize: 11, color: '#FFFFFF' },
});
