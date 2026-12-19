import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { GlassButton } from '../components/GlassButton';
import { remindersList } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { Container } from '../components/Container';
import { playFeedback } from '../utils/feedback';

type Props = { onBack: () => void; onProfile: () => void; onBuy: () => void };

export function RemindersScreen({ onBack, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  const [items, setItems] = useState(remindersList);

  const toggle = (id: string, val: boolean) => {
    playFeedback('tap');
    setItems((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: val } : r)));
  };

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Reminders & Breaks" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 50 }}>
<Container maxWidth={820}>
        <View style={styles.hero}>
          <Text style={[styles.title, { color: colors.navy }]}>Smart reminders & break alerts</Text>
          <Text style={[styles.sub, { color: colors.muted }]}>Keep your streak alive with timely nudges and Pomodoro breaks.</Text>
        </View>
        <View style={styles.list}>
          {items.map((r) => (
            <View key={r.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
              <View style={[styles.iconWrap, { backgroundColor: colors.purple[50] }]}>
                <Ionicons name={r.type === 'break' ? 'cafe-outline' : r.type === 'weak' ? 'warning-outline' : 'alarm-outline'} size={19} color={r.type === 'break' ? colors.coral[500] : colors.purple[500]} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.rowTitle, { color: colors.navy }]}>{r.title}</Text>
                <Text style={[styles.rowSub, { color: colors.muted }]}>{r.time} · {r.days}</Text>
              </View>
              <Switch value={r.enabled} onValueChange={(v) => toggle(r.id, v)} trackColor={{ false: colors.border, true: colors.purple[300] }} thumbColor={r.enabled ? colors.purple[500] : '#fff'} />
            </View>
          ))}
          <GlassButton label="Add custom reminder" icon="add-circle-outline" variant="white" fullWidth onPress={() => {}} style={{ marginTop: spacing.sm }} />
        </View>
      </ScrollView>
        </Container>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 20 },
  sub: { fontFamily: fonts.body, fontSize: 12, marginTop: 3 },
  list: { paddingHorizontal: spacing.lg, marginTop: spacing.lg },
  card: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radius.xl, padding: spacing.md, marginBottom: spacing.sm, borderWidth: 1, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 3 },
  iconWrap: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontFamily: fonts.headingBold, fontSize: 13 },
  rowSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 2 },
});
