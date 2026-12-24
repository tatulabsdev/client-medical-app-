import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { useTheme, fonts, radius, spacing } from '../theme';
import { Container } from '../components/Container';
import { playFeedback, getSoundEnabled, setSoundEnabled } from '../utils/feedback';
import { useShell } from '../context/ShellContext';

type Props = { onBack: () => void; onProfile: () => void; onBuy: () => void };

export function SettingsScreen({ onBack, onProfile, onBuy }: Props) {
  const { colors, isDark, toggle, canToggle } = useTheme();
  const { sidebarPinned, setSidebarPinned } = useShell();
  const [sound, setSound] = useState(getSoundEnabled());
  const [haptics, setHaptics] = useState(true);
  const [autoBreak, setAutoBreak] = useState(true);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Settings" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 70 }}>
<Container maxWidth={820}>
        <View style={styles.hero}>
          <Text style={[styles.title, { color: colors.navy }]}>App preferences</Text>
          <Text style={[styles.sub, { color: colors.muted }]}>Sound effects, motion, theme, privacy and study preferences.</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
          <Row icon="volume-high-outline" label="UI Sound effects" sub="Tap, reveal & success chimes" value={sound} onChange={(v: boolean) => { setSoundEnabled(v); setSound(v); if (v) playFeedback('success'); }} />
          <Row icon="phone-portrait-outline" label="Haptic feedback" sub="Vibration on taps & actions" value={haptics} onChange={setHaptics} divider />
          {canToggle && (
          <Row icon={isDark ? 'moon' : 'sunny'} label="Dark mode" sub="Switch between light & dark theme" value={isDark} onChange={() => { playFeedback('tap'); toggle(); }} divider />
          )}
          <Row icon="cafe-outline" label="Auto break alerts" sub="Remind after every 25 min session" value={autoBreak} onChange={setAutoBreak} divider />
          <Row icon="lock-closed-outline" label="Keep sidebar open" sub="Desktop: pin the menu instead of auto-hide" value={sidebarPinned} onChange={(v: boolean) => { playFeedback('tap'); setSidebarPinned(v); }} divider />
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
          <TouchableOpacity style={[styles.linkRow, { borderBottomColor: colors.border }]} activeOpacity={0.8} onPress={() => playFeedback('tap')}>
            <Ionicons name="shield-checkmark-outline" size={19} color={colors.purple[600]} />
            <Text style={[styles.linkText, { color: colors.navy }]}>Privacy policy & medical disclaimer</Text>
            <Ionicons name="chevron-forward" size={17} color={colors.muted} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.linkRow, { borderBottomWidth: 0 }]} activeOpacity={0.8} onPress={() => playFeedback('tap')}>
            <Ionicons name="help-circle-outline" size={19} color={colors.purple[600]} />
            <Text style={[styles.linkText, { color: colors.navy }]}>Help & report a bug</Text>
            <Ionicons name="chevron-forward" size={17} color={colors.muted} />
          </TouchableOpacity>
        </View>

        </Container>
      </ScrollView>
    </View>
  );
}

function Row({ icon, label, sub, value, onChange, divider }: any) {
  const { colors } = useTheme();
  return (
    <View style={[styles.row, divider && { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
      <View style={[styles.iconWrap, { backgroundColor: colors.purple[50] }]}>
        <Ionicons name={icon} size={19} color={colors.purple[600]} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.rowLabel, { color: colors.navy }]}>{label}</Text>
        <Text style={[styles.rowSub, { color: colors.muted }]}>{sub}</Text>
      </View>
      <Switch value={value} onValueChange={onChange} trackColor={{ false: colors.border, true: colors.purple[300] }} thumbColor={value ? colors.purple[500] : '#fff'} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 20 },
  sub: { fontFamily: fonts.body, fontSize: 12.5, marginTop: 3 },
  card: { marginHorizontal: spacing.lg, marginTop: spacing.lg, borderRadius: radius.xl, paddingHorizontal: spacing.md, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md },
  iconWrap: { width: 36, height: 36, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { fontFamily: fonts.headingSemi, fontSize: 13 },
  rowSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 1 },
  linkRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md, borderBottomWidth: 1 },
  linkText: { flex: 1, fontFamily: fonts.headingSemi, fontSize: 13 },
  dangerZone: { marginHorizontal: spacing.lg, marginTop: spacing.xl, borderRadius: radius.xl, padding: spacing.lg, borderWidth: 1 },
  dangerTitle: { fontFamily: fonts.headingBold, fontSize: 14 },
  dangerSub: { fontFamily: fonts.body, fontSize: 12, marginTop: 4, lineHeight: 17 },
});
