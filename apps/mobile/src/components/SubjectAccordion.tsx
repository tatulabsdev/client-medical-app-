import React, { useEffect, useRef, useState } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Subject } from '../data/mock';
import { useTheme, fonts } from '../theme';
import { Glass } from './Glass';
import { Reveal } from './Reveal';
import { playFeedback } from '../utils/feedback';

type Props = { subject: Subject; index: number; onOpen: (s: Subject, category?: string) => void };

/** Tap a subject and its sections drop down underneath, like "Show answer" does. */
export function SubjectAccordion({ subject, index, onOpen }: Props) {
  const { colors } = useTheme();
  const [open, setOpen] = useState(false);
  const rot = useRef(new Animated.Value(0)).current;
  const pct = Math.round((subject.completed / subject.topics) * 100);
  useEffect(() => { Animated.spring(rot, { toValue: open ? 1 : 0, useNativeDriver: true, damping: 14 }).start(); }, [open]);

  return (
    <Reveal delay={index * 60}>
      <Glass style={styles.card} rounded={22}>
        <View style={[styles.accent, { backgroundColor: subject.accent }]} />
        <TouchableOpacity activeOpacity={0.85} onPress={() => { playFeedback('tap'); setOpen(!open); }} style={styles.head}>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={[styles.name, { color: colors.navy }]} numberOfLines={2}>{subject.name}</Text>
            <Text style={[styles.meta, { color: colors.muted }]}>{subject.categories.length} sections · {subject.topics} topics</Text>
            <View style={[styles.track, { backgroundColor: colors.cardAlt }]}><View style={[styles.fill, { width: `${pct}%`, backgroundColor: subject.accent }]} /></View>
          </View>
          <View style={[styles.pct, { backgroundColor: subject.accent + '22' }]}><Text style={[styles.pctText, { color: subject.accent }]}>{pct}%</Text></View>
          <Animated.View style={{ transform: [{ rotate: rot.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '180deg'] }) }] }}>
            <Ionicons name="chevron-down" size={20} color={colors.muted} />
          </Animated.View>
        </TouchableOpacity>

        {open && (
          <Reveal>
            <View style={[styles.body, { borderTopColor: colors.border }]}>
              {subject.categories.map((c, i) => (
                <TouchableOpacity key={c.id} activeOpacity={0.8} onPress={() => { playFeedback('tap'); onOpen(subject, c.name); }} style={[styles.row, { backgroundColor: colors.cardAlt }]}>
                  <View style={[styles.dot, { backgroundColor: subject.accent }]} />
                  <Text style={[styles.rowText, { color: colors.navy }]} numberOfLines={1}>{c.name}</Text>
                  {i === 0 && <View style={[styles.theory, { backgroundColor: subject.accent + '22' }]}><Text style={[styles.theoryText, { color: subject.accent }]}>Theory</Text></View>}
                  <Ionicons name="chevron-forward" size={15} color={colors.muted} />
                </TouchableOpacity>
              ))}
              <TouchableOpacity onPress={() => { playFeedback('tap'); onOpen(subject); }} style={[styles.openAll, { backgroundColor: subject.accent }]}>
                <Text style={styles.openAllText}>Open {subject.name}</Text>
                <Ionicons name="arrow-forward" size={15} color="#fff" />
              </TouchableOpacity>
            </View>
          </Reveal>
        )}
      </Glass>
    </Reveal>
  );
}

const styles = StyleSheet.create({
  card: { marginBottom: 12, overflow: 'hidden' },
  accent: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 5 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 16, paddingLeft: 20, paddingRight: 14 },
  name: { fontFamily: fonts.headingBold, fontSize: 15 },
  meta: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 2 },
  track: { height: 5, borderRadius: 3, marginTop: 10, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 3 },
  pct: { paddingHorizontal: 9, paddingVertical: 4, borderRadius: 99 },
  pctText: { fontFamily: fonts.headingBold, fontSize: 11.5 },
  body: { borderTopWidth: 1, padding: 12, paddingLeft: 18, gap: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingVertical: 12, borderRadius: 14 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  rowText: { flex: 1, fontFamily: fonts.headingSemi, fontSize: 13 },
  theory: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 99 },
  theoryText: { fontFamily: fonts.bodyBold, fontSize: 10 },
  openAll: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 12, borderRadius: 14, marginTop: 2 },
  openAllText: { fontFamily: fonts.headingBold, fontSize: 13, color: '#fff' },
});
