import { Container } from '../components/Container';
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { OfferBanner } from '../components/OfferBanner';
import { StreakCard } from '../components/StreakCard';
import { SubjectCard } from '../components/SubjectCard';
import { YearTabBar } from '../components/YearTabBar';
import { BottomNav } from '../components/BottomNav';
import { GlassButton } from '../components/GlassButton';
import { PressableScale } from '../components/PressableScale';
import {
  subjectsByYear, years, weakTopics, communityPosts, bookmarkedQuestions, remindersList, Subject,
} from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';
import { useResponsive } from '../utils/useResponsive';
import { Grid } from '../components/Grid';
import { Reveal } from '../components/Reveal';
import { useShell } from '../context/ShellContext';

type Props = {
  onOpenSubject: (subject: Subject) => void;
  onGo: (screen: string) => void;
};

const QUICK_TILES = [
  { key: 'bookmarks', label: 'Bookmarks', sub: 'Saved questions', icon: 'bookmark-outline', color: '#7C3AED', bg: '#F1ECFF' },
  { key: 'weakTopics', label: 'Weak Topics', sub: 'AI detected', icon: 'warning-outline', color: '#EA5E3B', bg: '#FFE4DA' },
  { key: 'reminders', label: 'Reminders', sub: 'Break & study alerts', icon: 'alarm-outline', color: '#0284C7', bg: '#E0F2FE' },
  { key: 'purchases', label: 'My Purchases', sub: 'Plans & coupons', icon: 'diamond-outline', color: '#16A34A', bg: '#DCFCE7' },
  { key: 'analytics', label: 'Analytics', sub: 'Performance', icon: 'stats-chart-outline', color: '#4F46E5', bg: '#E0E7FF' },
  { key: 'focus', label: 'Focus Mode', sub: 'Timer & no-distraction', icon: 'timer-outline', color: '#565270', bg: '#EEF0F6' },
] as const;

export function HomeScreen({ onOpenSubject, onGo }: Props) {
  const { colors, isDark } = useTheme();
  const { user } = useShell();
  const { quickCols, subjectCols, postCols } = useResponsive();
  const [yearId, setYearId] = useState(user.yearId);
  const subjects = subjectsByYear[yearId];
  const currentYear = years.find((y) => y.id === yearId);
  const registeredYear = years.find((y) => y.id === user.yearId);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader onProfile={() => onGo('profile')} onBuy={() => onGo('plans')} />

      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 118 }} showsVerticalScrollIndicator={false}>
<Container maxWidth={1200}>
        <View style={styles.greetingRow}>
          <View>
            <Text style={[styles.hello, { color: colors.navy }]}>Hi, {user.name.split(' ')[0]} 👋</Text>
            <Text style={[styles.tagline, { color: colors.muted }]}>Registered Year: {registeredYear?.name}</Text>
          </View>
          <View style={[styles.regBadge, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
            <Ionicons name="school-outline" size={13} color={colors.purple[600]} />
            <Text style={[styles.regBadgeText, { color: colors.purple[700] }]}>{registeredYear?.short} Yr</Text>
          </View>
        </View>

        <YearTabBar selectedYearId={yearId} registeredYearId={user.yearId} onSelect={setYearId} />

        <Reveal delay={80}><OfferBanner /></Reveal>
        <Reveal delay={160}><StreakCard /></Reveal>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>Quick access</Text>
          <Text style={[styles.sectionLink, { color: colors.purple[600] }]}>Tap any feature</Text>
        </View>
        <View style={{ paddingHorizontal: spacing.lg }}>
          <Grid cols={quickCols} gap={spacing.sm}>
            {QUICK_TILES.map((t) => (
              <PressableScale key={t.key} onPress={() => onGo(t.key)}>
                <View style={[styles.quickTile, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
                  <View style={[styles.quickIcon, { backgroundColor: isDark ? colors.cardAlt : t.bg }]}>
                    <Ionicons name={t.icon as any} size={20} color={t.color} />
                  </View>
                  <Text style={[styles.quickLabel, { color: colors.navy }]}>{t.label}</Text>
                  <Text style={[styles.quickSub, { color: colors.muted }]}>{t.sub}</Text>
                </View>
              </PressableScale>
            ))}
          </Grid>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>{currentYear?.name} subjects</Text>
          <View style={[styles.countPill, { backgroundColor: colors.cardAlt }]}>
            <Text style={[styles.countPillText, { color: colors.purple[700] }]}>{subjects.length} subjects</Text>
          </View>
        </View>

        <View style={styles.subjectList}>
          <Grid cols={subjectCols} gap={spacing.md}>
            {subjects.map((s, i) => (
              <SubjectCard key={s.id} name={s.name} topics={s.topics} completed={s.completed} accent={s.accent} index={i} onPress={() => onOpenSubject(s)} />
            ))}
          </Grid>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>Weak topics</Text>
          <TouchableOpacity activeOpacity={0.75} onPress={() => { playFeedback('tap'); onGo('weakTopics'); }}>
            <Text style={[styles.sectionLink, { color: colors.purple[600] }]}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.pad}>
          {weakTopics.slice(0, 3).map((w) => (
            <View key={w.id} style={[styles.weakRow, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
              <View style={[styles.weakIcon, { backgroundColor: colors.coral[100] }]}>
                <Text style={[styles.weakPct, { color: colors.coral[600] }]}>{w.accuracy}%</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.weakTopic, { color: colors.navy }]}>{w.topic}</Text>
                <Text style={[styles.weakSub, { color: colors.muted }]}>{w.subject} · {w.questions} questions</Text>
              </View>
              <GlassButton label="Drill" variant="primary" small onPress={() => onGo('weakTopics')} />
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>Reminders & breaks</Text>
          <TouchableOpacity activeOpacity={0.75} onPress={() => { playFeedback('tap'); onGo('reminders'); }}>
            <Text style={[styles.sectionLink, { color: colors.purple[600] }]}>Manage</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.pad}>
          <TouchableOpacity
            style={[styles.reminderCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}
            activeOpacity={0.9}
            onPress={() => { playFeedback('tap'); onGo('reminders'); }}
          >
            <View style={[styles.reminderIcon, { backgroundColor: colors.coral[50] }]}>
              <Ionicons name="alarm-outline" size={20} color={colors.coral[600]} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.reminderTitle, { color: colors.navy }]}>{remindersList[0].title}</Text>
              <Text style={[styles.reminderSub, { color: colors.muted }]}>{remindersList[0].time} · {remindersList[0].days}</Text>
            </View>
            <View style={[styles.activeTag, { backgroundColor: colors.success + '22' }]}>
              <Text style={[styles.activeTagText, { color: colors.success }]}>ON</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>Bookmarks preview</Text>
          <TouchableOpacity activeOpacity={0.75} onPress={() => { playFeedback('tap'); onGo('bookmarks'); }}>
            <Text style={[styles.sectionLink, { color: colors.purple[600] }]}>Open library</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.bookmarkRow}>
          {bookmarkedQuestions.map((q) => (
            <PressableScale key={q.id} onPress={() => onGo('bookmarks')}>
              <View style={[styles.bookmarkCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
                <View style={styles.bookmarkTop}>
                  <Ionicons name="bookmark" size={15} color={colors.purple[600]} />
                  <Text style={[styles.bookmarkCode, { color: colors.purple[600] }]}>{q.code}</Text>
                </View>
                <Text style={[styles.bookmarkTitle, { color: colors.navy }]} numberOfLines={2}>{q.diagramName}</Text>
                <Text style={[styles.bookmarkSub, { color: colors.muted }]}>{q.subjectName}</Text>
              </View>
            </PressableScale>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>Community Hall</Text>
          <TouchableOpacity activeOpacity={0.75} onPress={() => { playFeedback('tap'); onGo('community'); }}>
            <Text style={[styles.sectionLink, { color: colors.purple[600] }]}>Enter hall</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.pad}>
          <Grid cols={postCols} gap={spacing.md}>
            {communityPosts.slice(0, 2).map((p) => (
              <TouchableOpacity
                key={p.id}
                style={[styles.postCard, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}
                activeOpacity={0.9}
                onPress={() => { playFeedback('tap'); onGo('community'); }}
              >
                <View style={styles.postTop}>
                  <View style={[styles.postAvatar, { backgroundColor: colors.purple[100] }]}>
                    <Text style={[styles.postAvatarText, { color: colors.purple[700] }]}>{p.author.charAt(0)}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.postAuthor, { color: colors.navy }]}>{p.author}</Text>
                    <Text style={[styles.postMeta, { color: colors.muted }]}>{p.hall} · {p.time}</Text>
                  </View>
                </View>
                <Text style={[styles.postBody, { color: colors.navy }]} numberOfLines={2}>{p.body}</Text>
                <Text style={[styles.postStats, { color: colors.muted }]}>❤ {p.likes}   💬 {p.comments}</Text>
              </TouchableOpacity>
            ))}
          </Grid>
        </View>
      </Container>
</ScrollView>

      <BottomNav
        active="home"
        onChange={(key) => {
          if (key === 'subjects') onGo('subjects');
          if (key === 'community') onGo('community');
          if (key === 'analytics') onGo('analytics');
          if (key === 'profile') onGo('profile');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  greetingRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  hello: { fontFamily: fonts.headingExtraBold, fontSize: 21 },
  tagline: { fontFamily: fonts.body, fontSize: 12.5, marginTop: 2 },
  regBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: radius.full, borderWidth: 1 },
  regBadgeText: { fontFamily: fonts.headingBold, fontSize: 11 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, marginTop: spacing.xl, marginBottom: spacing.sm },
  sectionTitle: { fontFamily: fonts.headingBold, fontSize: 16 },
  sectionLink: { fontFamily: fonts.headingBold, fontSize: 12 },
  countPill: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full },
  countPillText: { fontFamily: fonts.headingBold, fontSize: 10 },
  quickTile: { borderRadius: radius.lg, padding: spacing.sm, alignItems: 'center', borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 3 },
  quickIcon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginBottom: 6 },
  quickLabel: { fontFamily: fonts.headingBold, fontSize: 11, textAlign: 'center' },
  quickSub: { fontFamily: fonts.body, fontSize: 9.5, textAlign: 'center', marginTop: 1 },
  subjectList: { paddingHorizontal: spacing.lg },
  pad: { paddingHorizontal: spacing.lg },
  weakRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, borderRadius: radius.lg, padding: spacing.md, marginBottom: spacing.sm, borderWidth: 1, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 3 },
  weakIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  weakPct: { fontFamily: fonts.headingExtraBold, fontSize: 12 },
  weakTopic: { fontFamily: fonts.headingBold, fontSize: 13 },
  weakSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 2 },
  reminderCard: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, borderRadius: radius.xl, padding: spacing.md, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  reminderIcon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  reminderTitle: { fontFamily: fonts.headingBold, fontSize: 13 },
  reminderSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 2 },
  activeTag: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: radius.full },
  activeTagText: { fontFamily: fonts.headingBold, fontSize: 10 },
  bookmarkRow: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  bookmarkCard: { width: 168, borderRadius: radius.xl, padding: spacing.md, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  bookmarkTop: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 6 },
  bookmarkCode: { fontFamily: fonts.headingBold, fontSize: 10 },
  bookmarkTitle: { fontFamily: fonts.headingSemi, fontSize: 12.5, lineHeight: 17 },
  bookmarkSub: { fontFamily: fonts.body, fontSize: 10.5, marginTop: 6 },
  postCard: { borderRadius: radius.xl, padding: spacing.lg, marginBottom: spacing.md, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  postTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  postAvatar: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  postAvatarText: { fontFamily: fonts.headingBold, fontSize: 13 },
  postAuthor: { fontFamily: fonts.headingBold, fontSize: 13 },
  postMeta: { fontFamily: fonts.body, fontSize: 11.5 },
  postBody: { fontFamily: fonts.body, fontSize: 12.5, lineHeight: 18.5 },
  postStats: { fontFamily: fonts.headingSemi, fontSize: 11.5, marginTop: spacing.sm },
});
