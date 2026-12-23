import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, fonts, radius } from '../theme';
import { useShell } from '../context/ShellContext';
import { playFeedback } from '../utils/feedback';
import { subjectsByYear, years, Question, Subject } from '../data/mock';
import { allQuestions } from '../data/content';

type Props = { onOpenQuestion: (q: Question) => void; onOpenSubject: (s: Subject) => void };

const SUGGESTIONS = ['Humerus', 'Forceps', 'OSCE', 'X-ray', 'Spotter', 'Histology'];

export function SearchOverlay({ onOpenQuestion, onOpenSubject }: Props) {
  const { colors } = useTheme();
  const { searchOpen, setSearchOpen } = useShell();
  const insets = useSafeAreaInsets();
  const [q, setQ] = useState('');
  const input = useRef<any>(null);
  const fade = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (searchOpen) {
      setQ('');
      Animated.timing(fade, { toValue: 1, duration: 200, useNativeDriver: true }).start();
      setTimeout(() => input.current?.focus(), 120);
    } else fade.setValue(0);
  }, [searchOpen]);

  // "/" opens search on web
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const h = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') { e.preventDefault(); setSearchOpen(true); }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, []);

  const allSubjects = useMemo(() => years.flatMap((y) => (subjectsByYear[y.id] ?? []).map((s) => ({ ...s, year: y.name }))), []);
  const term = q.trim().toLowerCase();
  const qs = term
    ? allQuestions().filter((x) => [x.diagramName, x.keyPoints, x.subjectName, x.categoryName, x.code].join(' ').toLowerCase().includes(term))
    : [];
  const qsShown = qs.slice(0, 25);
  const subs = term ? allSubjects.filter((s) => s.name.toLowerCase().includes(term)) : [];

  return (
    <Modal visible={searchOpen} transparent animationType="none" onRequestClose={() => setSearchOpen(false)}>
      <Animated.View style={[styles.backdrop, { backgroundColor: colors.overlay, opacity: fade }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={() => setSearchOpen(false)} />
        <View style={[styles.box, { marginTop: insets.top + 60, backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.inputRow, { borderBottomColor: colors.border }]}>
            <Ionicons name="search" size={20} color={colors.purple[500]} />
            <TextInput
              ref={input}
              value={q}
              onChangeText={setQ}
              placeholder="Search questions, diagrams, subjects…"
              placeholderTextColor={colors.muted}
              style={[styles.input, { color: colors.navy }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]}
            />
            <TouchableOpacity onPress={() => setSearchOpen(false)}>
              <Ionicons name="close-circle" size={22} color={colors.muted} />
            </TouchableOpacity>
          </View>
          <ScrollView style={{ maxHeight: 440 }} keyboardShouldPersistTaps="handled">
            {!term && (
              <View style={{ padding: 16 }}>
                <Text style={[styles.label, { color: colors.muted }]}>TRY SEARCHING</Text>
                <View style={styles.chips}>
                  {SUGGESTIONS.map((s) => (
                    <TouchableOpacity key={s} onPress={() => setQ(s)} style={[styles.chip, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
                      <Text style={[styles.chipText, { color: colors.purple[700] }]}>{s}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            )}
            {!!subs.length && <Text style={[styles.label, { color: colors.muted, padding: 16, paddingBottom: 4 }]}>SUBJECTS</Text>}
            {subs.map((s) => (
              <TouchableOpacity key={s.id} style={styles.row} onPress={() => { playFeedback('tap'); setSearchOpen(false); onOpenSubject(s); }}>
                <View style={[styles.rowIcon, { backgroundColor: s.accent + '22' }]}><Ionicons name="library" size={17} color={s.accent} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.rowTitle, { color: colors.navy }]}>{s.name}</Text>
                  <Text style={[styles.rowSub, { color: colors.muted }]}>{s.year} · {s.categories.length} sections</Text>
                </View>
                <Ionicons name="chevron-forward" size={15} color={colors.muted} />
              </TouchableOpacity>
            ))}
            {!!qs.length && <Text style={[styles.label, { color: colors.muted, padding: 16, paddingBottom: 4 }]}>QUESTIONS</Text>}
            {qsShown.map((x) => (
              <TouchableOpacity key={x.id} style={styles.row} onPress={() => { playFeedback('tap'); setSearchOpen(false); onOpenQuestion(x); }}>
                <View style={[styles.rowIcon, { backgroundColor: colors.purple[50] }]}><Ionicons name="document-text" size={17} color={colors.purple[600]} /></View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.rowTitle, { color: colors.navy }]}>{x.diagramName}</Text>
                  <Text style={[styles.rowSub, { color: colors.muted }]} numberOfLines={1}>{x.subjectName} · {x.categoryName} · {x.code}</Text>
                </View>
                <Ionicons name="chevron-forward" size={15} color={colors.muted} />
              </TouchableOpacity>
            ))}
            {!!term && !qs.length && !subs.length && (
              <View style={{ padding: 32, alignItems: 'center' }}>
                <Ionicons name="search-outline" size={34} color={colors.muted} />
                <Text style={[styles.rowTitle, { color: colors.navy, marginTop: 8 }]}>No matches for “{q}”</Text>
                <Text style={[styles.rowSub, { color: colors.muted }]}>Try a diagram name, instrument or key point.</Text>
              </View>
            )}
          </ScrollView>
        </View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, alignItems: 'center', paddingHorizontal: 14 },
  box: { position: 'relative', zIndex: 5, width: '100%', maxWidth: 640, borderRadius: radius.xxl, borderWidth: 1, overflow: 'hidden' },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 18, height: 60, borderBottomWidth: 1 },
  input: { flex: 1, fontFamily: fonts.bodyMedium, fontSize: 15 },
  label: { fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1.2 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  chip: { paddingHorizontal: 13, paddingVertical: 7, borderRadius: 99, borderWidth: 1 },
  chipText: { fontFamily: fonts.headingSemi, fontSize: 12 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingVertical: 11 },
  rowIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  rowTitle: { fontFamily: fonts.headingSemi, fontSize: 13.5 },
  rowSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 1 },
});
