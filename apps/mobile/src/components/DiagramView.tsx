import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, spacing } from '../theme';

export function DiagramView({ name, type }: { name: string; type?: string }) {
  const icon =
    type === 'instrument' ? 'construct' : type === 'xray' ? 'scan' : type === 'specimen' ? 'flask' : 'body';
  return (
    <View style={styles.wrap}>
      <View style={styles.canvas}>
        <View style={styles.gridLineH} />
        <View style={styles.gridLineV} />
        <View style={styles.iconCircle}>
          <Ionicons name={icon as any} size={46} color={colors.purple[500]} />
        </View>
        <View style={styles.callout}>
          <View style={styles.dot} />
          <View style={styles.line} />
          <Text style={styles.calloutText} numberOfLines={1}>{name}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: spacing.lg, marginTop: spacing.md },
  canvas: {
    height: 190,
    borderRadius: radius.xl,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  gridLineH: { position: 'absolute', top: '50%', left: 0, right: 0, height: 1, backgroundColor: colors.purple[50] },
  gridLineV: { position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1, backgroundColor: colors.purple[50] },
  iconCircle: {
    width: 92, height: 92, borderRadius: radius.full,
    backgroundColor: colors.purple[50],
    alignItems: 'center', justifyContent: 'center',
  },
  callout: {
    position: 'absolute', right: 18, bottom: 18,
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 10, paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1, borderColor: colors.border,
  },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.purple[500], marginRight: 6 },
  line: { width: 14, height: 1.5, backgroundColor: colors.purple[500], marginRight: 6 },
  calloutText: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.navy, maxWidth: 150 },
});
