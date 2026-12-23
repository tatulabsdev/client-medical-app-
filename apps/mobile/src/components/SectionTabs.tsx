import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Subject } from '../data/mock';
import { useTheme, fonts, radius } from '../theme';
import { playFeedback } from '../utils/feedback';

/** All sections visible at once (wraps onto more lines on small screens). */
export function SectionTabs({ subject, active, onPick }: { subject: Subject; active: string; onPick: (name: string) => void }) {
  const { colors } = useTheme();
  return (
    <View style={styles.wrap}>
      {subject.categories.map((c) => {
        const on = c.name === active;
        return (
          <TouchableOpacity
            key={c.id}
            activeOpacity={0.85}
            onPress={() => { playFeedback('tap'); onPick(c.name); }}
            style={[styles.pill, { backgroundColor: on ? subject.accent : colors.glassBg, borderColor: on ? subject.accent : colors.glassBorder }]}
          >
            <Text style={[styles.text, { color: on ? '#fff' : colors.navy }]} numberOfLines={1}>{c.name}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16, paddingTop: 16 },
  pill: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: radius.full, borderWidth: 1, maxWidth: '100%' },
  text: { fontFamily: fonts.headingSemi, fontSize: 12 },
});
