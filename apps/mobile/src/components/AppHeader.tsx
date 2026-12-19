import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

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
            style={styles.avatar}
            activeOpacity={0.85}
            onPress={() => { playFeedback('tap'); onProfile?.(); }}
          >
            <Ionicons name="person" size={16} color={colors.purple[700]} />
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
            style={styles.buyPill}
            activeOpacity={0.88}
            onPress={() => { playFeedback('tap'); onBuy?.(); }}
          >
            <Ionicons name="diamond" size={11} color={colors.white} />
            <Text style={styles.buyText}>Buy</Text>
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
  left: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  right: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  iconBtn: { width: 34, height: 34, alignItems: 'center', justifyContent: 'center', borderRadius: radius.full },
  avatar: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    backgroundColor: colors.purple[100],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.purple[400],
    ...shadow.card,
  },
  onlineDot: {
    position: 'absolute',
    bottom: -1,
    right: -1,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: colors.success,
    borderWidth: 1.5,
    borderColor: colors.white,
  },
  center: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, justifyContent: 'center' },
  logoBox: {
    width: 26,
    height: 26,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  crossH: {
    position: 'absolute',
    width: 20,
    height: 7,
    borderRadius: 2,
    backgroundColor: colors.purple[500],
  },
  crossV: {
    position: 'absolute',
    width: 7,
    height: 20,
    borderRadius: 2,
    backgroundColor: colors.purple[500],
  },
  crossCoral: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.coral[500],
  },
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
  buyPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.purple[500],
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: radius.full,
    ...shadow.floating,
  },
  buyText: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.white },
});
