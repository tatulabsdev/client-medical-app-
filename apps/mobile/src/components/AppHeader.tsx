import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, radius, spacing, shadow } from '../theme';

type Props = {
  title?: string;
  showBack?: boolean;
  onBack?: () => void;
  onProfile?: () => void;
  onBuy?: () => void;
};

export function AppHeader({ title = 'MBBS Study', showBack, onBack, onProfile, onBuy }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 8 }]}>
      <View style={styles.row}>
        <View style={styles.left}>
          {showBack ? (
            <TouchableOpacity style={styles.iconBtn} onPress={onBack} activeOpacity={0.7}>
              <Ionicons name="arrow-back" size={22} color={colors.navy} />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
              <Ionicons name="menu" size={24} color={colors.navy} />
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.avatar} activeOpacity={0.85} onPress={onProfile}>
            <Text style={styles.avatarText}>A</Text>
            <View style={styles.onlineDot} />
          </TouchableOpacity>
        </View>

        <View style={styles.center}>
          <View style={styles.logo}>
            <Ionicons name="medical" size={16} color={colors.purple[500]} />
          </View>
          <Text style={styles.title} numberOfLines={1}>{title}</Text>
        </View>

        <View style={styles.right}>
          <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
            <Ionicons name="notifications-outline" size={22} color={colors.navy} />
            <View style={styles.bellBadge} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.buyPill} activeOpacity={0.85} onPress={onBuy}>
            <Ionicons name="diamond" size={12} color={colors.white} />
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
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  left: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  right: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  iconBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: radius.full },
  avatar: {
    width: 36, height: 36, borderRadius: radius.full,
    backgroundColor: colors.purple[100],
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: colors.white,
    ...shadow.card,
  },
  avatarText: { fontFamily: fonts.headingBold, color: colors.purple[700], fontSize: 14 },
  onlineDot: {
    position: 'absolute', bottom: 0, right: 0,
    width: 9, height: 9, borderRadius: 5,
    backgroundColor: colors.success, borderWidth: 1.5, borderColor: colors.white,
  },
  center: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1, justifyContent: 'center' },
  logo: {
    width: 30, height: 30, borderRadius: radius.md,
    backgroundColor: colors.purple[50],
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontFamily: fonts.headingBold, fontSize: 15, color: colors.purple[900], maxWidth: 130 },
  bellBadge: {
    position: 'absolute', top: 8, right: 8,
    width: 8, height: 8, borderRadius: 4, backgroundColor: colors.coral[500],
  },
  buyPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: colors.purple[500],
    paddingHorizontal: spacing.md, paddingVertical: 7,
    borderRadius: radius.full,
    ...shadow.floating,
  },
  buyText: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.white },
});
