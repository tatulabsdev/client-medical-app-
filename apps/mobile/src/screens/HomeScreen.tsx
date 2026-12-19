import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { OfferBanner } from '../components/OfferBanner';
import { StreakCard } from '../components/StreakCard';
import { SubjectCard } from '../components/SubjectCard';
import { CategoryTabs } from '../components/CategoryTabs';
import { BottomNav } from '../components/BottomNav';
import { subjectsByYear, years } from '../data/mock';
import { colors, fonts, radius, spacing, subjectAccents, shadow } from '../theme';

export function HomeScreen() {
  const [yearId, setYearId] = useState('3');
  const [activeTab, setActiveTab] = useState('Spotters');

  const subjects = subjectsByYear[yearId];
  const currentYear = years.find((y) => y.id === yearId);

  return (
    <View style={styles.root}>
      <AppHeader />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 130 }}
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
          <TouchableOpacity activeOpacity={0.7}>
            <Text style={styles.sectionLink}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.subjectList}>
          {subjects.map((s, i) => (
            <SubjectCard
              key={s.id}
              name={s.name}
              topics={s.topics}
              completed={s.completed}
              accent={subjectAccents[i % subjectAccents.length]}
              index={i}
            />
          ))}
        </View>

        <View style={{ marginTop: spacing.lg }}>
          <CategoryTabs active={activeTab} onPress={setActiveTab} />
        </View>
      </ScrollView>

      <BottomNav active="home" />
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
  sectionLink: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.purple[500] },
  subjectList: { paddingHorizontal: spacing.lg },
});
