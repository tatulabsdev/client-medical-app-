import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { fonts } from '../theme';
import { years, Subject } from '../data/mock';
import { resolveTopic, topicOfDay } from '../data/content';
import { playFeedback } from '../utils/feedback';

/** One topic per year, changing every day. Visible to free users too. */
export function TopicOfDay({ yearId, onOpen }: { yearId: string; onOpen: (s: Subject, category?: string) => void }) {
  const t = topicOfDay(yearId);
  const { subject, category } = resolveTopic(yearId, t);
  const year = years.find((y) => y.id === yearId)?.name;
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      disabled={!subject}
      onPress={() => { playFeedback('tap'); if (subject) onOpen(subject, category); }}
      style={styles.wrap}
    >
      <LinearGradient colors={['#2E1065', '#5B21B6', '#7C3AED']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.card}>
        <View style={styles.glow} />
        <View style={styles.top}>
          <View style={styles.tag}><Ionicons name="bulb" size={12} color="#FDE68A" /><Text style={styles.tagText}>TOPIC OF THE DAY · {year?.toUpperCase()}</Text></View>
        </View>
        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.meta}>{t.subjectName} · {t.categoryName}</Text>
        <Text style={styles.blurb}>{t.blurb}</Text>
        <View style={styles.cta}><Text style={styles.ctaText}>Study this now</Text><Ionicons name="arrow-forward" size={15} color="#4C1D95" /></View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: 16, marginTop: 14, borderRadius: 26, shadowColor: '#7C3AED', shadowOffset: { width: 0, height: 14 }, shadowOpacity: 0.3, shadowRadius: 26, elevation: 8 },
  card: { borderRadius: 26, padding: 20, overflow: 'hidden' },
  glow: { position: 'absolute', right: -50, top: -50, width: 170, height: 170, borderRadius: 85, backgroundColor: 'rgba(255,255,255,0.12)' },
  top: { flexDirection: 'row' },
  tag: { flexDirection: 'row', alignItems: 'center', gap: 6, backgroundColor: 'rgba(255,255,255,0.16)', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 99 },
  tagText: { fontFamily: fonts.bodyBold, fontSize: 10, letterSpacing: 1, color: '#fff' },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 21, color: '#fff', marginTop: 14 },
  meta: { fontFamily: fonts.bodySemi, fontSize: 12.5, color: '#DDD6FE', marginTop: 3 },
  blurb: { fontFamily: fonts.body, fontSize: 13, color: '#EDE9FE', marginTop: 10, lineHeight: 19 },
  cta: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', backgroundColor: '#fff', paddingHorizontal: 15, paddingVertical: 9, borderRadius: 99, marginTop: 16 },
  ctaText: { fontFamily: fonts.headingBold, fontSize: 12.5, color: '#4C1D95' },
});
