import React, { useState } from 'react';
import { Modal, Platform, Pressable, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, fonts, radius } from '../theme';
import { useData } from '../context/DataContext';
import { Glass } from './Glass';
import { GlassButton } from './GlassButton';
import { playFeedback } from '../utils/feedback';

const DAY = 86400000;
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export function ExamCountdown() {
  const { colors } = useTheme();
  const { examDate, setExamDate } = useData();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [err, setErr] = useState('');

  const days = examDate ? Math.round((startOfDay(new Date(examDate)) - startOfDay(new Date())) / DAY) : null;

  const pick = (n: number) => { playFeedback('success'); setExamDate(new Date(startOfDay(new Date()) + n * DAY).toISOString()); setOpen(false); };
  const saveText = () => {
    const m = text.trim().match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/);
    if (!m) { setErr('Use the format DD/MM/YYYY'); return; }
    const d = new Date(+m[3], +m[2] - 1, +m[1]);
    if (isNaN(d.getTime()) || d.getMonth() !== +m[2] - 1) { setErr('That date does not exist'); return; }
    if (startOfDay(d) < startOfDay(new Date())) { setErr('Choose a date in the future'); return; }
    playFeedback('success'); setExamDate(d.toISOString()); setOpen(false); setText(''); setErr('');
  };

  return (
    <>
      <Glass style={styles.card} rounded={26}>
        <LinearGradient colors={['rgba(124,58,237,0.16)', 'transparent']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={StyleSheet.absoluteFill as any} />
        {days === null ? (
          <TouchableOpacity activeOpacity={0.85} onPress={() => { playFeedback('tap'); setOpen(true); }} style={styles.row}>
            <View style={[styles.icon, { backgroundColor: colors.purple[500] }]}><Ionicons name="calendar" size={22} color="#fff" /></View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { color: colors.navy }]}>Set your exam date</Text>
              <Text style={[styles.sub, { color: colors.muted }]}>See how many days are left, every day.</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.muted} />
          </TouchableOpacity>
        ) : (
          <View style={styles.row}>
            <View style={[styles.bigWrap, { backgroundColor: days <= 14 ? colors.coral[500] : colors.purple[500] }]}>
              <Text style={styles.big}>{Math.max(days, 0)}</Text>
              <Text style={styles.bigSub}>{days === 1 ? 'day' : 'days'}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.title, { color: colors.navy }]}>{days > 0 ? `${days} ${days === 1 ? 'day' : 'days'} to go for your exam` : days === 0 ? 'Your exam is today. All the best!' : 'Your exam date has passed'}</Text>
              <Text style={[styles.sub, { color: colors.muted }]}>{fmt(examDate!)}</Text>
            </View>
            <TouchableOpacity onPress={() => { playFeedback('tap'); setOpen(true); }} style={[styles.edit, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
              <Ionicons name="create-outline" size={17} color={colors.navy} />
            </TouchableOpacity>
          </View>
        )}
      </Glass>

      <Modal transparent visible={open} animationType="fade" onRequestClose={() => setOpen(false)}>
        <View style={[styles.bg, { backgroundColor: colors.overlay }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setOpen(false)} />
          <View style={[styles.modal, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.mTitle, { color: colors.navy }]}>When is your exam?</Text>
            <Text style={[styles.sub, { color: colors.muted, marginBottom: 14 }]}>Pick a quick option or type the exact date.</Text>
            <View style={styles.chips}>
              {[30, 60, 90, 120].map((n) => (
                <TouchableOpacity key={n} onPress={() => pick(n)} style={[styles.chip, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
                  <Text style={[styles.chipText, { color: colors.purple[700] }]}>In {n} days</Text>
                </TouchableOpacity>
              ))}
            </View>
            <TextInput
              value={text} onChangeText={(v) => { setText(v); setErr(''); }} placeholder="DD/MM/YYYY" placeholderTextColor={colors.muted}
              keyboardType="numbers-and-punctuation"
              style={[styles.input, { color: colors.navy, backgroundColor: colors.cardAlt, borderColor: err ? colors.danger : colors.border }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]}
            />
            {!!err && <Text style={{ color: colors.danger, fontFamily: fonts.body, fontSize: 12, marginTop: 6 }}>{err}</Text>}
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
              {examDate && <GlassButton label="Remove" variant="white" onPress={() => { setExamDate(null); setOpen(false); }} style={{ flex: 1 }} />}
              <GlassButton label="Save date" variant="primary" onPress={saveText} style={{ flex: 1 }} />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginTop: 14, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 14 },
  icon: { width: 48, height: 48, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  bigWrap: { width: 62, height: 62, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  big: { fontFamily: fonts.headingExtraBold, fontSize: 24, color: '#fff', lineHeight: 28 },
  bigSub: { fontFamily: fonts.bodySemi, fontSize: 10, color: 'rgba(255,255,255,0.85)', marginTop: -2 },
  title: { fontFamily: fonts.headingBold, fontSize: 14.5 },
  sub: { fontFamily: fonts.body, fontSize: 12, marginTop: 2 },
  edit: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
  bg: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  modal: { position: 'relative', zIndex: 5, width: '100%', maxWidth: 400, borderRadius: 28, borderWidth: 1, padding: 22 },
  mTitle: { fontFamily: fonts.headingExtraBold, fontSize: 18, marginBottom: 2 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 14 },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 99, borderWidth: 1 },
  chipText: { fontFamily: fonts.headingSemi, fontSize: 12.5 },
  input: { height: 48, borderRadius: radius.lg, borderWidth: 1.5, paddingHorizontal: 14, fontFamily: fonts.bodySemi, fontSize: 15 },
});
