import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { remindersList } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onBack: () => void;
  onProfile: () => void;
  onBuy: () => void;
};

export function RemindersScreen({ onBack, onProfile, onBuy }: Props) {
  const [items, setItems] = useState(remindersList);

  const toggle = (id: string, val: boolean) => {
    playFeedback('tap');
    setItems((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: val } : r)));
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Reminders & Breaks" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 48 }}>
        <View style={styles.hero}>
          <Text style={styles.title}>Smart reminders & break alerts</Text>
          <Text style={styles.sub}>Keep your streak alive with timely nudges and Pomodoro breaks.</Text>
        </View>

        <View style={styles.list}>
          {items.map((r) => (
            <View key={r.id} style={styles.card}>
              <View style={styles.iconWrap}>
                <Ionicons
                  name={r.type === 'break' ? 'cafe-outline' : r.type === 'weak' ? 'warning-outline' : 'alarm-outline'}
                  size={19}
                  color={r.type === 'break' ? colors.coral[500] : colors.purple[500]}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.rowTitle}>{r.title}</Text>
                <Text style={styles.rowSub}>{r.time} · {r.days}</Text>
              </View>
              <Switch
                value={r.enabled}
                onValueChange={(v) => toggle(r.id, v)}
                trackColor={{ false: colors.border, true: colors.purple[300] }}
                thumbColor={r.enabled ? colors.purple[500] : '#fff'}
              />
            </View>
          ))}

          <TouchableOpacity style={styles.addBtn} activeOpacity={0.88} onPress={() => playFeedback('tap')}>
            <Ionicons name="add-circle-outline" size={18} color={colors.purple[600]} />
            <Text style={styles.addText}>Add custom reminder</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 20, color: colors.purple[900] },
  sub: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 3 },
  list: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadow.card,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.purple[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  rowSub: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 2 },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: spacing.sm,
    paddingVertical: 13,
    borderRadius: radius.lg,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.purple[300],
    backgroundColor: colors.purple[50],
  },
  addText: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.purple[700] },
});
