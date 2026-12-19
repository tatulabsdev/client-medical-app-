import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { years, subjectsByYear } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  selectedYearId: string;
  registeredYearId: string;
  onSelect: (id: string) => void;
};

export function YearTabBar({ selectedYearId, registeredYearId, onSelect }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.bar, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {years.map((y) => {
        const active = y.id === selectedYearId;
        const count = subjectsByYear[y.id]?.length ?? 0;
        return (
          <TouchableOpacity
            key={y.id}
            style={styles.segment}
            activeOpacity={0.86}
            onPress={() => {
              playFeedback('tap');
              onSelect(y.id);
            }}
          >
            {active ? (
              <LinearGradient colors={['#B39DFF', '#7C3AED', '#5B21B6']} style={styles.activeBox}>
                <View style={styles.activeShine} />
                <Text style={styles.yearShortActive}>
                  {y.short}{y.id === registeredYearId ? ' ★' : ''}
                </Text>
                <Text style={styles.yearSubActive}>{count} sub</Text>
              </LinearGradient>
            ) : (
              <View style={styles.inactiveBox}>
                <Text style={[styles.yearShort, { color: colors.navy }]}>
                  {y.short}{y.id === registeredYearId ? ' ★' : ''}
                </Text>
                <Text style={[styles.yearSub, { color: colors.muted }]}>{count} sub</Text>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', borderRadius: radius.xl, padding: 4, borderWidth: 1, marginHorizontal: spacing.lg, marginTop: spacing.sm },
  segment: { flex: 1 },
  activeBox: { paddingVertical: 8, borderRadius: radius.lg, alignItems: 'center', overflow: 'hidden' },
  activeShine: { position: 'absolute', top: 0, left: 0, right: 0, height: '46%', backgroundColor: 'rgba(255,255,255,0.28)' },
  inactiveBox: { paddingVertical: 8, alignItems: 'center' },
  yearShort: { fontFamily: fonts.headingBold, fontSize: 12 },
  yearShortActive: { fontFamily: fonts.headingBold, fontSize: 12, color: '#FFFFFF' },
  yearSub: { fontFamily: fonts.body, fontSize: 9, marginTop: 1 },
  yearSubActive: { fontFamily: fonts.body, fontSize: 9, marginTop: 1, color: '#EDE9FE' },
});
