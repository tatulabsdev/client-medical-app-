import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, radius, spacing, shadow } from '../theme';

export function AppHeader() {
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { paddingTop: insets.top + 8 }]}>
      <View style={styles.row}>
        <View style={styles.left}>
          <TouchableOpacity style={styles.iconBtn} activeOpacity={0.7}>
            <Ionicons name="menu" size={24} color={colors.navy} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.avatar} activeOpacity={0.85}>
            <Text style={styles.avatarText}>A</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.center}>
          <View style={styles.logo}>
            <Ionicons name="medical" size={18} color={colors.purple[500]} />
          </View>
          <Text style={styles.title}>MBBS Study</Text>
        </View>

        <TouchableOpacity style={styles.buyPill} activeOpacity={0.85}>
          <Ionicons name="diamond" size={13} color={colors.white} />
          <Text style={styles.buyText}>Buy</Text>
        </TouchableOpacity>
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
  left: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  iconBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center', borderRadius: radius.full },
  avatar: {
    width: 36, height: 36, borderRadius: radius.full,
    backgroundColor: colors.purple[100],
    alignItems: 'center', justifyContent: 'center',
    borderWidth: 2, borderColor: colors.white,
    ...shadow.card,
  },
  avatarText: { fontFamily: fonts.headingBold, color: colors.purple[700], fontSize: 14 },
  center: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  logo: {
    width: 32, height: 32, borderRadius: radius.md,
    backgroundColor: colors.purple[50],
    alignItems: 'center', justifyContent: 'center',
  },
  title: { fontFamily: fonts.headingBold, fontSize: 16, color: colors.purple[900] },
  buyPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: colors.purple[500],
    paddingHorizontal: spacing.md, paddingVertical: 8,
    borderRadius: radius.full,
    ...shadow.floating,
  },
  buyText: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.white },
});
