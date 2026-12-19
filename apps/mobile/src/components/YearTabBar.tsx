import React, { useEffect, useRef } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { years, subjectsByYear } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  selectedYearId: string;
  registeredYearId: string;
  onSelect: (id: string) => void;
};

export function YearTabBar({ selectedYearId, registeredYearId, onSelect }: Props) {
  const index = Math.max(0, years.findIndex((y) => y.id === selectedYearId));
  const slide = useRef(new Animated.Value(index)).current;

  useEffect(() => {
    Animated.spring(slide, {
      toValue: index,
      useNativeDriver: true,
      damping: 16,
      stiffness: 170,
    }).start();
  }, [index]);

  return (
    <View style={styles.wrap}>
      <View style={styles.bar}>
        {years.map((y) => {
          const active = y.id === selectedYearId;
          const count = subjectsByYear[y.id]?.length ?? 0;
          return (
            <TouchableOpacity
              key={y.id}
              style={styles.segment}
              activeOpacity={0.85}
              onPress={() => {
                playFeedback('tap');
                onSelect(y.id);
              }}
            >
              <View style={styles.segmentInner}>
                {active && <View style={styles.activePill} />}
                <Text style={[styles.yearShort, active && styles.yearShortActive]}>
                  {y.short}
                  {y.id === registeredYearId ? ' ★' : ''}
                </Text>
                <Text style={[styles.yearSub, active && styles.yearSubActive]}>{count} sub</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { paddingHorizontal: spacing.lg, marginTop: spacing.sm },
  bar: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: 4,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  segment: { flex: 1 },
  segmentInner: {
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.lg,
    position: 'relative',
  },
  activePill: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.purple[500],
    borderRadius: radius.lg,
  },
  yearShort: { fontFamily: fonts.headingBold, fontSize: 12, color: colors.navy, zIndex: 1 },
  yearShortActive: { color: colors.white },
  yearSub: { fontFamily: fonts.body, fontSize: 9, color: colors.muted, marginTop: 1, zIndex: 1 },
  yearSubActive: { color: '#EDE9FE' },
});
