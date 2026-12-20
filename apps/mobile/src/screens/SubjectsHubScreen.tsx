import { Container } from '../components/Container';
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { AppHeader } from '../components/AppHeader';
import { YearTabBar } from '../components/YearTabBar';
import { SubjectCard } from '../components/SubjectCard';
import { BottomNav } from '../components/BottomNav';
import { subjectsByYear, years, userProfile, Subject } from '../data/mock';
import { useTheme, fonts, spacing } from '../theme';
import { useResponsive } from '../utils/useResponsive';
import { Grid } from '../components/Grid';

type Props = {
  onBack: () => void;
  onOpenSubject: (s: Subject) => void;
  onGo: (screen: string) => void;
  onProfile: () => void;
  onBuy: () => void;
};

export function SubjectsHubScreen({ onBack, onOpenSubject, onGo, onProfile, onBuy }: Props) {
  const { colors } = useTheme();
  const { subjectCols } = useResponsive();
  const [yearId, setYearId] = useState(userProfile.registeredYearId);
  const subjects = subjectsByYear[yearId] ?? [];
  const currentYear = years.find((y) => y.id === yearId);

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Subjects" onProfile={onProfile} onBuy={onBuy} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 118 }}>
<Container maxWidth={1200}>
        <View style={styles.hero}>
          <Text style={[styles.title, { color: colors.navy }]}>Explore subjects</Text>
          <Text style={[styles.sub, { color: colors.muted }]}>Choose year, then subject to open categories & questions.</Text>
        </View>

        <YearTabBar selectedYearId={yearId} registeredYearId={userProfile.registeredYearId} onSelect={setYearId} />

        <View style={styles.headerRow}>
          <Text style={[styles.sectionTitle, { color: colors.navy }]}>{currentYear?.name} subjects</Text>
          <Text style={[styles.count, { color: colors.purple[600] }]}>{subjects.length} subjects</Text>
        </View>

        <View style={styles.list}>
          <Grid cols={subjectCols} gap={spacing.md}>
            {subjects.map((s, i) => (
              <SubjectCard key={s.id} name={s.name} topics={s.topics} completed={s.completed} accent={s.accent} index={i} onPress={() => onOpenSubject(s)} />
            ))}
          </Grid>
        </View>
      </Container>
</ScrollView>

      <BottomNav
        active="subjects"
        onChange={(key) => {
          if (key === 'home') onGo('home');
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
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 21 },
  sub: { fontFamily: fonts.body, fontSize: 12.5, marginTop: 3 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: spacing.lg, marginTop: spacing.xl, marginBottom: spacing.sm },
  sectionTitle: { fontFamily: fonts.headingBold, fontSize: 16 },
  count: { fontFamily: fonts.headingBold, fontSize: 12 },
  list: { paddingHorizontal: spacing.lg },
});
