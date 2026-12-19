import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Switch, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { GlassButton } from '../components/GlassButton';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onBack: () => void;
  onProfile: () => void;
  onBuy: () => void;
};

export function SettingsScreen({ onBack, onProfile, onBuy }: Props) {
  const [sound, setSound] = useState(true);
  const [haptics, setHaptics] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoBreak, setAutoBreak] = useState(true);

  return (
    <View style={styles.root}>
      <AppHeader title="Settings" showBack onBack={onBack} onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 60 }}>
        <View style={styles.hero}>
          <Text style={styles.title}>App preferences</Text>
          <Text style={styles.sub}>Sound effects, motion, privacy and study preferences.</Text>
        </View>

        <View style={styles.card}>
          <Row icon="volume-high-outline" label="UI Sound effects" sub="Tap, reveal & success chimes" value={sound} onChange={(v: boolean) => { playFeedback('tap'); setSound(v); }} />
          <Row icon="phone-portrait-outline" label="Haptic feedback" sub="Vibration on taps & actions" value={haptics} onChange={setHaptics} divider />
          <Row icon="moon-outline" label="Dark mode" sub="Follow system by default" value={darkMode} onChange={setDarkMode} divider />
          <Row icon="cafe-outline" label="Auto break alerts" sub="Remind after every 25 min session" value={autoBreak} onChange={setAutoBreak} divider />
        </View>

        <View style={styles.card}>
          <TouchableOpacity style={styles.linkRow} activeOpacity={0.78} onPress={() => playFeedback('tap')}>
            <Ionicons name="shield-checkmark-outline" size={19} color={colors.purple[600]} />
            <Text style={styles.linkText}>Privacy policy & medical disclaimer</Text>
            <Ionicons name="chevron-forward" size={17} color={colors.muted} />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.linkRow, { borderBottomWidth: 0 }]} activeOpacity={0.78} onPress={() => playFeedback('tap')}>
            <Ionicons name="help-circle-outline" size={19} color={colors.purple[600]} />
            <Text style={styles.linkText}>Help & report a bug</Text>
            <Ionicons name="chevron-forward" size={17} color={colors.muted} />
          </TouchableOpacity>
        </View>

        <View style={styles.dangerZone}>
          <Text style={styles.dangerTitle}>Danger zone</Text>
          <Text style={styles.dangerSub}>This permanently removes your account, bookmarks, notes and progress. It cannot be undone.</Text>
          <GlassButton
            label="Delete Account"
            icon="trash-outline"
            variant="danger"
            fullWidth
            onPress={() => playFeedback('error')}
            style={{ marginTop: spacing.md }}
          />
        </View>
      </ScrollView>
    </View>
  );
}

function Row({ icon, label, sub, value, onChange, divider }: any) {
  return (
    <View style={[styles.row, divider && styles.divider]}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={19} color={colors.purple[600]} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowSub}>{sub}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onChange}
        trackColor={{ false: colors.border, true: colors.purple[300] }}
        thumbColor={value ? colors.purple[600] : '#fff'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 20, color: colors.purple[900] },
  sub: { fontFamily: fonts.body, fontSize: 12.5, color: colors.muted, marginTop: 3 },
  card: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    ...shadow.card,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: spacing.md },
  divider: { borderBottomWidth: 1, borderBottomColor: colors.border },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: radius.md,
    backgroundColor: colors.purple[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  rowSub: { fontFamily: fonts.body, fontSize: 11.5, color: colors.muted, marginTop: 1 },
  linkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  linkText: { flex: 1, fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  dangerZone: {
    marginHorizontal: spacing.lg,
    marginTop: spacing.xl,
    backgroundColor: '#FFF5F5',
    borderRadius: radius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: '#FCD4D4',
  },
  dangerTitle: { fontFamily: fonts.headingBold, fontSize: 14, color: '#B91C1C' },
  dangerSub: { fontFamily: fonts.body, fontSize: 12, color: '#7F1D1D', marginTop: 4, lineHeight: 17 },
});
