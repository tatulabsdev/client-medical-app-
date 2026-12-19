import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { OfferBanner } from '../components/OfferBanner';
import { StreakCard } from '../components/StreakCard';
import { SubjectCard } from '../components/SubjectCard';
import { YearTabBar } from '../components/YearTabBar';
import { BottomNav } from '../components/BottomNav';
import {
  subjectsByYear,
  years,
  weakTopics,
  communityPosts,
  userProfile,
  bookmarkedQuestions,
  remindersList,
  Subject,
} from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onOpenSubject: (subject: Subject) => void;
  onGo: (screen: 'home' | 'community' | 'analytics' | 'profile' | 'plans' | 'bookmarks' | 'weakTopics' | 'reminders' | 'purchases' | 'settings') => void;
};

const QUICK_TILES = [
  { key: 'bookmarks', label: 'Bookmarks', sub: 'Saved questions', icon: 'bookmark-outline', color: '#7C3AED', bg: '#F5F3FF' },
  { key: 'weakTopics', label: 'Weak Topics', sub: 'AI detected', icon: 'warning-outline', color: '#F0603D', bg: '#FDEDE7' },
  { key: 'reminders', label: 'Reminders', sub: 'Break & study alerts', icon: 'alarm-outline', color: '#06B6D4', bg: '#ECFEFF' },
  { key: 'purchases', label: 'My Purchases', sub: 'Plans & coupons', icon: 'diamond-outline', color: '#10B981', bg: '#ECFDF5' },
  { key: 'analytics', label: 'Analytics', sub: 'Performance', icon: 'stats-chart-outline', color: '#6366F1', bg: '#EEF2FF' },
  { key: 'settings', label: 'Settings', sub: 'Preferences', icon: 'settings-outline', color: '#8A8A9E', bg: '#F3F4F6' },
] as const;

export function HomeScreen({ onOpenSubject, onGo }: Props) {
  const [yearId, setYearId] = useState(userProfile.registeredYearId);
  const subjects = subjectsByYear[yearId];
  const currentYear = years.find((y) => y.id === yearId);
  const registeredYear = years.find((y) => y.id === userProfile.registeredYearId);

  return (
    <View style={styles.root}>
      <AppHeader
        onProfile={() => onGo('profile')}
        onBuy={() => onGo('plans')}
        onMenu={() => onGo('settings')}
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 118 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.greetingRow}>
          <View>
            <Text style={styles.hello}>Hi, {userProfile.name.split(' ')[0]} 👋</Text>
            <Text style={styles.tagline}>Registered Year: {registeredYear?.name}</Text>
          </View>
          <View style={styles.regBadge}>
            <Ionicons name="school-outline" size={13} color={colors.purple[600]} />
            <Text style={styles.regBadgeText}>{registeredYear?.short} Yr</Text>
          </View>
        </View>

        <YearTabBar
          selectedYearId={yearId}
          registeredYearId={userProfile.registeredYearId}
          onSelect={setYearId}
        />

        <OfferBanner />
        <StreakCard />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Quick access</Text>
          <Text style={styles.sectionLink}>Tap any feature</Text>
        </View>
        <View style={styles.quickGrid}>
          {QUICK_TILES.map((t) => (
            <TouchableOpacity
              key={t.key}
              style={styles.quickTile}
              activeOpacity={0.86}
              onPress={() => {
                playFeedback('tap');
                onGo(t.key as any);
              }}
            >
              <View style={[styles.quickIcon, { backgroundColor: t.bg }]}>
                <Ionicons name={t.icon as any} size={20} color={t.color} />
              </View>
              <Text style={styles.quickLabel}>{t.label}</Text>
              <Text style={styles.quickSub}>{t.sub}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{currentYear?.name} subjects</Text>
          <View style={styles.countPill}>
            <Text style={styles.countPillText}>{subjects.length} subjects</Text>
          </View>
        </View>

        <View style={styles.subjectList}>
          {subjects.map((s, i) => (
            <SubjectCard
              key={s.id}
              name={s.name}
              topics={s.topics}
              completed={s.completed}
              accent={s.accent}
              index={i}
              onPress={() => onOpenSubject(s)}
            />
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Weak topics</Text>
          <TouchableOpacity activeOpacity={0.75} onPress={() => { playFeedback('tap'); onGo('weakTopics'); }}>
            <Text style={styles.sectionLink}>See all</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.pad}>
          {weakTopics.slice(0, 3).map((w) => (
            <TouchableOpacity
              key={w.id}
              style={styles.weakRow}
              activeOpacity={0.88}
              onPress={() => { playFeedback('tap'); onGo('weakTopics'); }}
            >
              <View style={styles.weakIcon}>
                <Text style={styles.weakPct}>{w.accuracy}%</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.weakTopic}>{w.topic}</Text>
                <Text style={styles.weakSub}>{w.subject} · {w.questions} questions</Text>
              </View>
              <View style={styles.drillBtn}>
                <Text style={styles.drillText}>Drill</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Reminders & breaks</Text>
          <TouchableOpacity activeOpacity={0.75} onPress={() => { playFeedback('tap'); onGo('reminders'); }}>
            <Text style={styles.sectionLink}>Manage</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.pad}>
          <TouchableOpacity
            style={styles.reminderCard}
            activeOpacity={0.88}
            onPress={() => { playFeedback('tap'); onGo('reminders'); }}
          >
            <View style={styles.reminderIcon}>
              <Ionicons name="alarm-outline" size={20} color={colors.coral[500]} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.reminderTitle}>{remindersList[0].title}</Text>
              <Text style={styles.reminderSub}>{remindersList[0].time} · {remindersList[0].days}</Text>
            </View>
            <View style={styles.activeTag}>
              <Text style={styles.activeTagText}>ON</Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Bookmarks preview</Text>
          <TouchableOpacity activeOpacity={0.75} onPress={() => { playFeedback('tap'); onGo('bookmarks'); }}>
            <Text style={styles.sectionLink}>Open library</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.bookmarkRow}>
          {bookmarkedQuestions.map((q) => (
            <TouchableOpacity
              key={q.id}
              style={styles.bookmarkCard}
              activeOpacity={0.88}
              onPress={() => { playFeedback('tap'); onGo('bookmarks'); }}
            >
              <View style={styles.bookmarkTop}>
                <Ionicons name="bookmark" size={15} color={colors.purple[500]} />
                <Text style={styles.bookmarkCode}>{q.code}</Text>
              </View>
              <Text style={styles.bookmarkTitle} numberOfLines={2}>{q.diagramName}</Text>
              <Text style={styles.bookmarkSub}>{q.subjectName}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Community Hall</Text>
          <TouchableOpacity activeOpacity={0.75} onPress={() => { playFeedback('tap'); onGo('community'); }}>
            <Text style={styles.sectionLink}>Enter hall</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.pad}>
          {communityPosts.slice(0, 2).map((p) => (
            <TouchableOpacity
              key={p.id}
              style={styles.postCard}
              activeOpacity={0.88}
              onPress={() => { playFeedback('tap'); onGo('community'); }}
            >
              <View style={styles.postTop}>
                <View style={styles.postAvatar}>
                  <Text style={styles.postAvatarText}>{p.author.charAt(0)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.postAuthor}>{p.author}</Text>
                  <Text style={styles.postMeta}>{p.hall} · {p.time}</Text>
                </View>
              </View>
              <Text style={styles.postBody} numberOfLines={2}>{p.body}</Text>
              <Text style={styles.postStats}>❤ {p.likes}   💬 {p.comments}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <BottomNav
        active="home"
        onChange={(key) => {
          if (key === 'community') onGo('community');
          if (key === 'analytics') onGo('analytics');
          if (key === 'profile') onGo('profile');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
  },
  hello: { fontFamily: fonts.headingExtraBold, fontSize: 21, color: colors.purple[900] },
  tagline: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 2 },
  regBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.purple[50],
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.purple[200],
  },
  regBadgeText: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.purple[700] },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
  },
  sectionTitle: { fontFamily: fonts.headingBold, fontSize: 16, color: colors.purple[900] },
  sectionLink: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.purple[500] },
  countPill: { backgroundColor: colors.purple[50], paddingHorizontal: 8, paddingVertical: 3, borderRadius: radius.full },
  countPillText: { fontFamily: fonts.headingSemi, fontSize: 10, color: colors.purple[700] },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  quickTile: {
    width: '31.5%',
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.sm,
    alignItems: 'center',
    ...shadow.card,
  },
  quickIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 6,
  },
  quickLabel: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.navy, textAlign: 'center' },
  quickSub: { fontFamily: fonts.body, fontSize: 9, color: colors.muted, textAlign: 'center', marginTop: 1 },
  subjectList: { paddingHorizontal: spacing.lg },
  pad: { paddingHorizontal: spacing.lg },
  weakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    padding: spacing.md,
    marginBottom: spacing.sm,
    ...shadow.card,
  },
  weakIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: colors.coral[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  weakPct: { fontFamily: fonts.headingBold, fontSize: 12, color: colors.coral[600] },
  weakTopic: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  weakSub: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 2 },
  drillBtn: { backgroundColor: colors.purple[500], paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.full },
  drillText: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.white },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    ...shadow.card,
  },
  reminderIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.full,
    backgroundColor: colors.coral[50],
    alignItems: 'center',
    justifyContent: 'center',
  },
  reminderTitle: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  reminderSub: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 2 },
  activeTag: { backgroundColor: '#ECFDF5', paddingHorizontal: 8, paddingVertical: 4, borderRadius: radius.full },
  activeTagText: { fontFamily: fonts.headingBold, fontSize: 10, color: '#059669' },
  bookmarkRow: { paddingHorizontal: spacing.lg, gap: spacing.sm },
  bookmarkCard: {
    width: 165,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    ...shadow.card,
  },
  bookmarkTop: { flexDirection: 'row', alignItems: 'center', gap: 5, marginBottom: 6 },
  bookmarkCode: { fontFamily: fonts.headingSemi, fontSize: 10, color: colors.purple[600] },
  bookmarkTitle: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.navy, lineHeight: 17 },
  bookmarkSub: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, marginTop: 6 },
  postCard: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadow.card,
  },
  postTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  postAvatar: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.purple[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  postAvatarText: { fontFamily: fonts.headingBold, color: colors.purple[700], fontSize: 13 },
  postAuthor: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  postMeta: { fontFamily: fonts.body, fontSize: 11, color: colors.muted },
  postBody: { fontFamily: fonts.body, fontSize: 12, color: colors.navy, lineHeight: 18 },
  postStats: { fontFamily: fonts.bodyMedium, fontSize: 11, color: colors.muted, marginTop: spacing.sm },
});
