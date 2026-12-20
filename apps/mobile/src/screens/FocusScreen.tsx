import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Defs, LinearGradient as SvgGrad, Stop } from 'react-native-svg';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { Container } from '../components/Container';
import { GlassButton } from '../components/GlassButton';
import { Reveal } from '../components/Reveal';
import { useTheme, fonts, radius, spacing } from '../theme';
import { useShell } from '../context/ShellContext';
import { playFeedback } from '../utils/feedback';
import { subjectsByYear, years } from '../data/mock';

type Props = { onGo: (s: string) => void; onProfile: () => void; onBuy: () => void };

const FOCUS_PRESETS = [15, 25, 45, 60];
const BREAK_PRESETS = [5, 10, 15];

export function FocusScreen({ onGo, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  const { timer, startTimer, pauseTimer, resetTimer, skipPhase, configureTimer, focusMode, setFocusMode, user } = useShell();

  const total = (timer.mode === 'focus' ? timer.focusMin : timer.breakMin) * 60;
  const pct = 1 - timer.remaining / total;
  const mm = String(Math.floor(timer.remaining / 60)).padStart(2, '0');
  const ss = String(timer.remaining % 60).padStart(2, '0');
  const R = 112, C = 2 * Math.PI * R;
  const isFocus = timer.mode === 'focus';
  const subjects = ['Any subject', ...(subjectsByYear[user.yearId] ?? []).map((s) => s.name)];

  const Chip = ({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) => (
    <TouchableOpacity onPress={() => { playFeedback('tap'); onPress(); }} style={[styles.chip, { backgroundColor: active ? colors.purple[500] : colors.cardAlt, borderColor: active ? colors.purple[500] : colors.border }]}>
      <Text style={[styles.chipText, { color: active ? '#fff' : colors.navy }]}>{label}</Text>
    </TouchableOpacity>
  );

  const Stepper = ({ value, onChange, min, max, step = 5 }: { value: number; onChange: (n: number) => void; min: number; max: number; step?: number }) => (
    <View style={[styles.stepper, { borderColor: colors.border, backgroundColor: colors.cardAlt }]}>
      <TouchableOpacity disabled={timer.running} onPress={() => onChange(Math.max(min, value - step))}><Ionicons name="remove" size={18} color={colors.navy} /></TouchableOpacity>
      <Text style={[styles.stepVal, { color: colors.navy }]}>{value}m</Text>
      <TouchableOpacity disabled={timer.running} onPress={() => onChange(Math.min(max, value + step))}><Ionicons name="add" size={18} color={colors.navy} /></TouchableOpacity>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <AppHeader title="Focus Mode" onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <Container maxWidth={760}>
          <Reveal>
            <View style={[styles.hero, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
              <Text style={[styles.phase, { color: isFocus ? colors.purple[600] : colors.success }]}>{isFocus ? 'FOCUS SESSION' : 'BREAK TIME ☕'}</Text>
              <View style={{ width: 260, height: 260, alignItems: 'center', justifyContent: 'center' }}>
                <Svg width={260} height={260} viewBox="0 0 260 260">
                  <Defs>
                    <SvgGrad id="g" x1="0" y1="0" x2="1" y2="1">
                      <Stop offset="0" stopColor={isFocus ? '#B39DFF' : '#86EFAC'} />
                      <Stop offset="1" stopColor={isFocus ? '#6D28D9' : '#16A34A'} />
                    </SvgGrad>
                  </Defs>
                  <Circle cx="130" cy="130" r={R} stroke={colors.border} strokeWidth="14" fill="none" />
                  <Circle cx="130" cy="130" r={R} stroke="url(#g)" strokeWidth="14" fill="none" strokeLinecap="round" strokeDasharray={`${C}`} strokeDashoffset={C * (1 - pct)} transform="rotate(-90 130 130)" />
                </Svg>
                <View style={StyleSheet.absoluteFill as any} pointerEvents="none">
                  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                    <Text style={[styles.time, { color: colors.navy }]}>{mm}:{ss}</Text>
                    <Text style={[styles.timeSub, { color: colors.muted }]}>{timer.subject}</Text>
                  </View>
                </View>
              </View>

              <View style={styles.controls}>
                <TouchableOpacity onPress={() => { playFeedback('tap'); resetTimer(); }} style={[styles.round, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
                  <Ionicons name="refresh" size={20} color={colors.navy} />
                </TouchableOpacity>
                <GlassButton label={timer.running ? 'Pause' : timer.remaining < total ? 'Resume' : 'Start'} icon={timer.running ? 'pause' : 'play'} variant={isFocus ? 'primary' : 'success'} onPress={() => (timer.running ? pauseTimer() : startTimer())} style={{ minWidth: 150 }} />
                <TouchableOpacity onPress={() => { playFeedback('tap'); skipPhase(); }} style={[styles.round, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
                  <Ionicons name="play-skip-forward" size={20} color={colors.navy} />
                </TouchableOpacity>
              </View>

              <View style={styles.stats}>
                <View style={styles.stat}><Text style={[styles.statNum, { color: colors.navy }]}>{timer.sessions}</Text><Text style={[styles.statLbl, { color: colors.muted }]}>sessions done</Text></View>
                <View style={[styles.statDiv, { backgroundColor: colors.border }]} />
                <View style={styles.stat}><Text style={[styles.statNum, { color: colors.navy }]}>{timer.sessions * timer.focusMin}m</Text><Text style={[styles.statLbl, { color: colors.muted }]}>focused today</Text></View>
              </View>
            </View>
          </Reveal>

          <Reveal delay={120}>
            <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
              <Text style={[styles.cardTitle, { color: colors.navy }]}>Study time setter</Text>
              <Text style={[styles.cardSub, { color: colors.muted }]}>Choose a focus length and break length. Locked while the timer is running.</Text>
              <Text style={[styles.lbl, { color: colors.muted }]}>FOCUS LENGTH</Text>
              <View style={styles.row}>
                {FOCUS_PRESETS.map((m) => <Chip key={m} label={`${m} min`} active={timer.focusMin === m} onPress={() => !timer.running && configureTimer({ focusMin: m })} />)}
                <Stepper value={timer.focusMin} min={5} max={120} onChange={(n) => configureTimer({ focusMin: n })} />
              </View>
              <Text style={[styles.lbl, { color: colors.muted }]}>BREAK LENGTH</Text>
              <View style={styles.row}>
                {BREAK_PRESETS.map((m) => <Chip key={m} label={`${m} min`} active={timer.breakMin === m} onPress={() => !timer.running && configureTimer({ breakMin: m })} />)}
                <Stepper value={timer.breakMin} min={1} max={30} step={1} onChange={(n) => configureTimer({ breakMin: n })} />
              </View>
              <Text style={[styles.lbl, { color: colors.muted }]}>STUDYING</Text>
              <View style={styles.row}>
                {subjects.map((s) => <Chip key={s} label={s} active={timer.subject === s} onPress={() => configureTimer({ subject: s })} />)}
              </View>
            </View>
          </Reveal>

          <Reveal delay={220}>
            <TouchableOpacity
              activeOpacity={0.9}
              onPress={() => { playFeedback('success'); setFocusMode(!focusMode); if (!focusMode) { startTimer(); onGo('subjects'); } }}
              style={[styles.card, styles.distract, { backgroundColor: colors.purple[50], borderColor: colors.purple[300] }]}
            >
              <View style={[styles.dIcon, { backgroundColor: colors.purple[500] }]}><Ionicons name="eye-off" size={22} color="#fff" /></View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.cardTitle, { color: colors.navy }]}>{focusMode ? 'Distraction-free is ON' : 'Enter distraction-free mode'}</Text>
                <Text style={[styles.cardSub, { color: colors.muted, marginBottom: 0 }]}>Hides menus, notifications and tabs. Just you and your questions.</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={colors.muted} />
            </TouchableOpacity>
          </Reveal>
        </Container>
      </ScrollView>
      <BottomNav active="home" onChange={(k) => onGo(k)} />
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { alignItems: 'center', margin: spacing.lg, padding: 22, borderRadius: 32, borderWidth: 1, shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.14, shadowRadius: 28, elevation: 8 },
  phase: { fontFamily: fonts.bodyBold, fontSize: 11.5, letterSpacing: 1.6, marginBottom: 6 },
  time: { fontFamily: fonts.headingExtraBold, fontSize: 56, letterSpacing: -1 },
  timeSub: { fontFamily: fonts.bodyMedium, fontSize: 12.5, marginTop: -2 },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 8 },
  round: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  stats: { flexDirection: 'row', alignItems: 'center', marginTop: 22, gap: 26 },
  stat: { alignItems: 'center' },
  statNum: { fontFamily: fonts.headingExtraBold, fontSize: 20 },
  statLbl: { fontFamily: fonts.body, fontSize: 11 },
  statDiv: { width: 1, height: 28 },
  card: { marginHorizontal: spacing.lg, marginBottom: spacing.lg, padding: 18, borderRadius: radius.xxl, borderWidth: 1, shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.08, shadowRadius: 14, elevation: 3 },
  cardTitle: { fontFamily: fonts.headingBold, fontSize: 15.5 },
  cardSub: { fontFamily: fonts.body, fontSize: 12.5, marginTop: 3, marginBottom: 6, lineHeight: 18 },
  lbl: { fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1.2, marginTop: 14, marginBottom: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center' },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 99, borderWidth: 1.5 },
  chipText: { fontFamily: fonts.headingSemi, fontSize: 12.5 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, height: 36, borderRadius: 99, borderWidth: 1 },
  stepVal: { fontFamily: fonts.headingBold, fontSize: 13, minWidth: 34, textAlign: 'center' },
  distract: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  dIcon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
});
