import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';
import { userProfile } from '../data/mock';

type Props = {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  onProfile?: () => void;
  onBuy?: () => void;
  onMenu?: () => void;
};

export function AppHeader({ title = 'MBBS Study', showBack, onBack, onProfile, onBuy, onMenu }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 10 }]}>
      <View style={styles.row}>
        <View style={styles.left}>
          {showBack ? (
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => { playFeedback('tap'); onBack?.(); }}
              activeOpacity={0.75}
            >
              <Ionicons name="arrow-back" size={22} color={colors.navy} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              style={styles.iconBtn}
              onPress={() => { playFeedback('tap'); onMenu?.(); }}
              activeOpacity={0.75}
            >
              <Ionicons name="menu" size={23} color={colors.navy} />
            </TouchableOpacity>
          )}

          <TouchableOpacity
            style={styles.avatarWrap}
            activeOpacity={0.88}
            onPress={() => { playFeedback('tap'); onProfile?.(); }}
          >
            <LinearGradient
              colors={['#A78BFA', '#7C3AED', '#5B21B6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.avatarGrad}
            >
              <Text style={styles.avatarInitial}>{userProfile.avatarInitial}</Text>
            </LinearGradient>
            <View style={styles.onlineDot} />
          </TouchableOpacity>
        </View>

        <View style={styles.center}>
          <View style={styles.logoBox}>
            <View style={styles.crossH} />
            <View style={styles.crossV} />
            <View style={styles.crossCoral} />
          </View>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
        </View>

        <View style={styles.right}>
          <TouchableOpacity style={styles.iconBtn} activeOpacity={0.75} onPress={() => playFeedback('tap')}>
            <Ionicons name="notifications-outline" size={21} color={colors.navy} />
            <View style={styles.bellBadge} />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.buyWrap}
            activeOpacity={0.9}
            onPress={() => { playFeedback('tap'); onBuy?.(); }}
          >
            <LinearGradient
              colors={['#A78BFA', '#7C3AED', '#5B21B6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.buyPill}
            >
              <View style={styles.buyShine} />
              <View style={styles.buyBorder} />
              <Ionicons name="diamond" size={11} color="#fff" />
              <Text style={styles.buyText}>Buy</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  left: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  iconBtn: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: radius.full },

  avatarWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2.5,
    borderColor: '#FFFFFF',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 10,
  },
  avatarGrad: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarInitial: {
    fontFamily: fonts.headingExtraBold,
    fontSize: 16,
    color: '#FFFFFF',
  },
  onlineDot: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  center: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, justifyContent: 'center' },
  logoBox: { width: 26, height: 26, alignItems: 'center', justifyContent: 'center', position: 'relative' },
  crossH: { position: 'absolute', width: 20, height: 7, borderRadius: 2, backgroundColor: colors.purple[500] },
  crossV: { position: 'absolute', width: 7, height: 20, borderRadius: 2, backgroundColor: colors.purple[500] },
  crossCoral: { position: 'absolute', bottom: 0, right: 0, width: 6, height: 6, borderRadius: 3, backgroundColor: colors.coral[500] },
  title: { fontFamily: fonts.headingBold, fontSize: 15, color: colors.purple[900], maxWidth: 125 },

  bellBadge: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.coral[500],
  },

  buyWrap: { borderRadius: radius.full, overflow: 'hidden', ...shadow.floating },
  buyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.full,
    overflow: 'hidden',
  },
  buyShine: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '48%',
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  buyBorder: {
    ...StyleSheet.absoluteFillObject,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  buyText: { fontFamily: fonts.headingBold, fontSize: 11.5, color: '#FFFFFF' },
});
