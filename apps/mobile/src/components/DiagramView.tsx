import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, fonts, radius, spacing } from '../theme';

export function DiagramView({ name, type }: { name: string; type?: string }) {
  const { colors } = useTheme();
  const icon = type === 'instrument' ? 'construct' : type === 'xray' ? 'scan' : type === 'specimen' ? 'flask' : 'body';
  return (
    <View style={{ marginHorizontal: spacing.lg, marginTop: spacing.md }}>
      <View style={[styles.canvas, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={[styles.gridLineH, { backgroundColor: colors.purple[50] }]} />
        <View style={[styles.gridLineV, { backgroundColor: colors.purple[50] }]} />
        <View style={[styles.iconCircle, { backgroundColor: colors.purple[50] }]}>
          <Ionicons name={icon as any} size={46} color={colors.purple[500]} />
        </View>
        <View style={[styles.callout, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
          <View style={[styles.dot, { backgroundColor: colors.purple[500] }]} />
          <View style={[styles.line, { backgroundColor: colors.purple[500] }]} />
          <Text style={[styles.calloutText, { color: colors.navy }]} numberOfLines={1}>{name}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  canvas: { height: 190, borderRadius: radius.xl, borderWidth: 1, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  gridLineH: { position: 'absolute', top: '50%', left: 0, right: 0, height: 1 },
  gridLineV: { position: 'absolute', left: '50%', top: 0, bottom: 0, width: 1 },
  iconCircle: { width: 92, height: 92, borderRadius: 46, alignItems: 'center', justifyContent: 'center' },
  callout: { position: 'absolute', right: 18, bottom: 18, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 10, paddingVertical: 6, borderRadius: radius.full, borderWidth: 1 },
  dot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  line: { width: 14, height: 1.5, marginRight: 6 },
  calloutText: { fontFamily: fonts.headingSemi, fontSize: 11, maxWidth: 150 },
});
