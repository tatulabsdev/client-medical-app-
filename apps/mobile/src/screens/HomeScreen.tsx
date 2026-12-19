import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { OfferBanner } from '../components/OfferBanner';
import { StreakCard } from '../components/StreakCard';
import { SubjectCard } from '../components/SubjectCard';
import { BottomNav } from '../components/BottomNav';
import { subjectsByYear, years, weakTopics, communityPosts, Subject } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';

type Props = {
  onOpenSubject: (subject: Subject) => void;
  onGo: (screen: 'community' | 'analytics' | 'profile' | 'plans') => void;
};

export function HomeScreen({ onOpenSubject, onGo }: Props) {
  const [yearId, setYearId] = useState('3');
  const subjects = subjectsByYear[yearId];
  const currentYear = years.find((y) => y.id === yearId);

  return (
    <View style={styles.root}>
      <AppHeader
        onProfile={() => onGo('profile')}
        onBuy={() => onGo('plans')}
      />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.greeting}>
          <Text style={styles.hello}>Hi, Arjun 👋</Text>
          <Text style={styles.tagline}>Ready to master your practicals?</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.yearChips}>
          {years.map((y) => {
            const active = y.id === yearId;
            return (
              <TouchableOpacity
                key={y.id}
                onPress={() => setYearId(y.id)}
                style={[styles.yearChip, active && styles.yearChipActive]}
                activeOpacity={0.85}
              >
                <Text style={[styles.yearChipText, active && styles.yearChipTextActive]}>{y.name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <OfferBanner />
        <StreakCard />

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{currentYear?.name} subjects</Text>
          <Text style={styles.sectionLink}>{subjects.length} subjects</Text>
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
          <TouchableOpacity activeOpacity={0.7} onPress={() => onGo('analytics')}>
            <Text style={styles.sectionLink}>See analytics</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.pad}>
          {weakTopics.map((w) => (
            <View key={w.id} style={styles.weakRow}>
              <View style={styles.weakIcon}>
                <Text style={styles.weakPct}>{w.accuracy}%</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.weakTopic}>{w.topic}</Text>
                <Text style={styles.weakSub}>{w.subject} · {w.questions} questions</Text>
              </View>
              <TouchableOpacity style={styles.drillBtn} activeOpacity={0.85}>
                <Text style={styles.drillText}>Drill</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Community</Text>
          <TouchableOpacity activeOpacity={0.7} onPress={() => onGo('community')}>
            <Text style={styles.sectionLink}>Open feed</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.pad}>
          {communityPosts.slice(0, 2).map((p) => (
            <TouchableOpacity key={p.id} style={styles.postCard} activeOpacity={0.88} onPress={() => onGo('community')}>
              <View style={styles.postTop}>
                <View style={styles.postAvatar}>
                  <Text style={styles.postAvatarText}>{p.author.charAt(0)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.postAuthor}>{p.author}</Text>
                  <Text style={styles.postMeta}>{p.batch} · {p.time}</Text>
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
  greeting: { paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  hello: { fontFamily: fonts.headingExtraBold, fontSize: 24, color: colors.purple[900] },
  tagline: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 4 },
  yearChips: { paddingHorizontal: spacing.lg, paddingVertical: spacing.lg, gap: spacing.sm },
  yearChip: {
    paddingHorizontal: spacing.lg, paddingVertical: 9,
    backgroundColor: colors.white, borderRadius: radius.full,
    borderWidth: 1, borderColor: colors.border,
  },
  yearChipActive: { backgroundColor: colors.purple[500], borderColor: colors.purple[500], ...shadow.floating },
  yearChipText: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  yearChipTextActive: { color: colors.white },
  sectionHeader: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, marginTop: spacing.xxl, marginBottom: spacing.md,
  },
  sectionTitle: { fontFamily: fonts.headingBold, fontSize: 18, color: colors.purple[900] },
  sectionLink: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.purple[500] },
  subjectList: { paddingHorizontal: spacing.lg },
  pad: { paddingHorizontal: spacing.lg },
  weakRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    backgroundColor: colors.white, borderRadius: radius.lg,
    padding: spacing.md, marginBottom: spacing.sm, ...shadow.card,
  },
  weakIcon: {
    width: 46, height: 46, borderRadius: radius.full,
    backgroundColor: colors.coral[100], alignItems: 'center', justifyContent: 'center',
  },
  weakPct: { fontFamily: fonts.headingBold, fontSize: 12, color: colors.coral[600] },
  weakTopic: { fontFamily: fonts.headingSemi, fontSize: 14, color: colors.navy },
  weakSub: { fontFamily: fonts.body, fontSize: 11, color: colors.muted, marginTop: 2 },
  drillBtn: {
    backgroundColor: colors.purple[500], paddingHorizontal: spacing.md, paddingVertical: 7, borderRadius: radius.full,
  },
  drillText: { fontFamily: fonts.headingSemi, fontSize: 11, color: colors.white },
  postCard: {
    backgroundColor: colors.white, borderRadius: radius.xl, padding: spacing.lg,
    marginBottom: spacing.md, ...shadow.card,
  },
  postTop: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  postAvatar: {
    width: 34, height: 34, borderRadius: radius.full, backgroundColor: colors.purple[100],
    alignItems: 'center', justifyContent: 'center',
  },
  postAvatarText: { fontFamily: fonts.headingBold, color: colors.purple[700], fontSize: 13 },
  postAuthor: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  postMeta: { fontFamily: fonts.body, fontSize: 11, color: colors.muted },
  postBody: { fontFamily: fonts.body, fontSize: 13, color: colors.navy, lineHeight: 19 },
  postStats: { fontFamily: fonts.bodyMedium, fontSize: 11, color: colors.muted, marginTop: spacing.sm },
});
