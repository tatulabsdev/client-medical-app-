import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity, TextInput, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { GlassButton } from '../components/GlassButton';
import { Glass } from '../components/Glass';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { ConfirmModal } from '../components/ConfirmModal';
import { Reminder, useData } from '../context/DataContext';
import { useTheme, fonts, radius, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = { onBack: () => void; onProfile: () => void; onBuy: () => void };
const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const fmtTime = (h: number, m: number) => `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`;

export function RemindersScreen({ onBack, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  const { reminders, addReminder, deleteReminder, toggleReminder } = useData();
  const [kind, setKind] = useState<'time' | 'duration'>('time');
  const [label, setLabel] = useState('');
  const [hour, setHour] = useState(7);
  const [minute, setMinute] = useState(30);
  const [days, setDays] = useState<number[]>([1, 2, 3, 4, 5, 6]);
  const [dur, setDur] = useState(45);
  const [del, setDel] = useState<Reminder | null>(null);

  const step = (setter: (n: number) => void, v: number, d: number, mod: number) => { playFeedback('tap'); setter((v + d + mod) % mod); };
  const add = () => {
    playFeedback('success');
    addReminder({ kind, label: label.trim() || (kind === 'time' ? 'Study reminder' : 'Break reminder'), hour, minute, days: kind === 'time' ? days : [], durationMin: dur, enabled: true });
    setLabel('');
  };

  const Stepper = ({ v, onUp, onDown, text }: { v: number; onUp: () => void; onDown: () => void; text: string }) => (
    <View style={styles.stepCol}>
      <TouchableOpacity onPress={onUp} style={[styles.stepBtn, { backgroundColor: colors.cardAlt }]}><Ionicons name="chevron-up" size={18} color={colors.navy} /></TouchableOpacity>
      <Text style={[styles.stepVal, { color: colors.navy }]}>{text}</Text>
      <TouchableOpacity onPress={onDown} style={[styles.stepBtn, { backgroundColor: colors.cardAlt }]}><Ionicons name="chevron-down" size={18} color={colors.navy} /></TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.root}>
      <AppHeader title="Reminders" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        <Container maxWidth={720}>
          <Reveal>
            <Glass rounded={26} style={styles.card}>
              <Text style={[styles.h, { color: colors.navy }]}>New reminder</Text>
              <View style={[styles.seg, { backgroundColor: colors.cardAlt }]}>
                {([['time', 'alarm-outline', 'At a time'], ['duration', 'hourglass-outline', 'After a duration']] as const).map(([k, ic, l]) => (
                  <TouchableOpacity key={k} onPress={() => { playFeedback('tap'); setKind(k); }} style={[styles.segBtn, kind === k && { backgroundColor: colors.purple[500] }]}>
                    <Ionicons name={ic} size={16} color={kind === k ? '#fff' : colors.navy} /><Text style={[styles.segText, { color: kind === k ? '#fff' : colors.navy }]}>{l}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={[styles.hint, { color: colors.muted }]}>{kind === 'time' ? 'Rings at a clock time on the days you pick, like 7:30 AM every weekday.' : 'Counts down from now, like “remind me in 45 minutes” for a break.'}</Text>

              {kind === 'time' ? (
                <>
                  <View style={styles.timeRow}>
                    <Stepper v={hour} text={String(((hour + 11) % 12) + 1).padStart(2, '0')} onUp={() => step(setHour, hour, 1, 24)} onDown={() => step(setHour, hour, -1, 24)} />
                    <Text style={[styles.colon, { color: colors.navy }]}>:</Text>
                    <Stepper v={minute} text={String(minute).padStart(2, '0')} onUp={() => step(setMinute, minute, 5, 60)} onDown={() => step(setMinute, minute, -5, 60)} />
                    <TouchableOpacity onPress={() => { playFeedback('tap'); setHour((hour + 12) % 24); }} style={[styles.ampm, { backgroundColor: colors.purple[50], borderColor: colors.purple[300] }]}>
                      <Text style={[styles.ampmText, { color: colors.purple[700] }]}>{hour < 12 ? 'AM' : 'PM'}</Text>
                    </TouchableOpacity>
                  </View>
                  <View style={styles.days}>
                    {DAYS.map((d, i) => {
                      const on = days.includes(i);
                      return <TouchableOpacity key={i} onPress={() => { playFeedback('tap'); setDays(on ? days.filter((x) => x !== i) : [...days, i]); }} style={[styles.day, { backgroundColor: on ? colors.purple[500] : colors.cardAlt, borderColor: on ? colors.purple[500] : colors.border }]}><Text style={{ fontFamily: fonts.headingBold, fontSize: 12, color: on ? '#fff' : colors.navy }}>{d}</Text></TouchableOpacity>;
                    })}
                  </View>
                </>
              ) : (
                <View style={styles.presets}>
                  {[15, 25, 45, 60, 90].map((m) => (
                    <TouchableOpacity key={m} onPress={() => { playFeedback('tap'); setDur(m); }} style={[styles.preset, { backgroundColor: dur === m ? colors.purple[500] : colors.cardAlt, borderColor: dur === m ? colors.purple[500] : colors.border }]}>
                      <Text style={{ fontFamily: fonts.headingSemi, fontSize: 13, color: dur === m ? '#fff' : colors.navy }}>{m} min</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <TextInput value={label} onChangeText={setLabel} placeholder="Label (optional)" placeholderTextColor={colors.muted} style={[styles.input, { color: colors.navy, backgroundColor: colors.cardAlt, borderColor: colors.border }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]} />
              <GlassButton label="Add reminder" icon="add" variant="primary" fullWidth onPress={add} style={{ marginTop: 12 }} />
            </Glass>
          </Reveal>

          <Text style={[styles.group, { color: colors.muted }]}>YOUR REMINDERS · {reminders.length}</Text>
          {reminders.map((r, i) => (
            <Reveal key={r.id} delay={Math.min(i, 6) * 50}>
              <Glass rounded={20} style={styles.item}>
                <View style={[styles.ico, { backgroundColor: r.kind === 'time' ? colors.info + '22' : colors.warning + '22' }]}>
                  <Ionicons name={r.kind === 'time' ? 'alarm' : 'hourglass'} size={20} color={r.kind === 'time' ? colors.info : colors.warning} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.iTitle, { color: colors.navy }]} numberOfLines={1}>{r.label}</Text>
                  <Text style={[styles.iSub, { color: colors.muted }]}>
                    {r.kind === 'time' ? `${fmtTime(r.hour, r.minute)} · ${r.days.length === 7 ? 'Every day' : r.days.length ? r.days.map((d) => ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]).join(', ') : 'Once'}` : `After ${r.durationMin} minutes`}
                  </Text>
                </View>
                <Switch value={r.enabled} onValueChange={() => { playFeedback('tap'); toggleReminder(r.id); }} trackColor={{ true: colors.purple[500], false: colors.border }} thumbColor="#fff" {...({ activeThumbColor: "#fff" } as any)} />
                <TouchableOpacity onPress={() => { playFeedback('tap'); setDel(r); }} style={[styles.trash, { backgroundColor: colors.coral[50] }]}><Ionicons name="trash-outline" size={17} color={colors.coral[600]} /></TouchableOpacity>
              </Glass>
            </Reveal>
          ))}
          {!reminders.length && <Text style={[styles.hint, { color: colors.muted, textAlign: 'center', marginTop: 20 }]}>No reminders yet. Add one above.</Text>}
        </Container>
      </ScrollView>
      <ConfirmModal visible={!!del} danger title="Delete this reminder?" body={del?.label} confirmLabel="Delete" onCancel={() => setDel(null)} onConfirm={() => { if (del) deleteReminder(del.id); setDel(null); }} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  card: { margin: spacing.lg, padding: 18 },
  h: { fontFamily: fonts.headingExtraBold, fontSize: 18, marginBottom: 12 },
  seg: { flexDirection: 'row', padding: 4, borderRadius: radius.full },
  segBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 11, borderRadius: radius.full },
  segText: { fontFamily: fonts.headingSemi, fontSize: 12.5 },
  hint: { fontFamily: fonts.body, fontSize: 12, marginTop: 10, lineHeight: 18 },
  timeRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 14 },
  stepCol: { alignItems: 'center', gap: 6 },
  stepBtn: { width: 54, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  stepVal: { fontFamily: fonts.headingExtraBold, fontSize: 36, width: 70, textAlign: 'center' },
  colon: { fontFamily: fonts.headingExtraBold, fontSize: 32, marginBottom: 4 },
  ampm: { width: 58, height: 58, borderRadius: 18, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, marginLeft: 8 },
  ampmText: { fontFamily: fonts.headingExtraBold, fontSize: 16 },
  days: { flexDirection: 'row', justifyContent: 'center', gap: 8, marginTop: 14 },
  day: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5 },
  presets: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 14 },
  preset: { paddingHorizontal: 16, paddingVertical: 11, borderRadius: radius.full, borderWidth: 1.5 },
  input: { height: 48, borderRadius: radius.lg, borderWidth: 1.5, paddingHorizontal: 14, fontFamily: fonts.bodyMedium, fontSize: 14, marginTop: 16 },
  group: { fontFamily: fonts.bodyBold, fontSize: 10.5, letterSpacing: 1.2, paddingHorizontal: spacing.lg, marginBottom: 10, marginTop: 4 },
  item: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, marginHorizontal: spacing.lg, marginBottom: 10 },
  ico: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  iTitle: { fontFamily: fonts.headingSemi, fontSize: 13.5 },
  iSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 2 },
  trash: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
});
