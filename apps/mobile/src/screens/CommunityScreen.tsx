import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { communityPosts, communityHalls } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';
import { useResponsive } from '../utils/useResponsive';
import { Grid } from '../components/Grid';
import { Container } from '../components/Container';

type Props = {
  onGo: (screen: string) => void;
};

export function CommunityScreen({ onGo }: Props) {
  const { colors } = useTheme();
  const { hallCols } = useResponsive();
  const [activeHall, setActiveHall] = useState('Doubts Hall');

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Community Hall" onProfile={() => onGo('profile')} onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 118 }}>
        <View style={styles.hero}>
          <Text style={[styles.heroTitle, { color: colors.navy }]}>Community Hall</Text>
          <Text style={[styles.heroSub, { color: colors.muted }]}>Join halls, ask doubts, share viva tips & prep with your batch.</Text>
        </View>

        <View style={{ paddingHorizontal: spacing.lg, paddingVertical: spacing.md }}>
          <Grid cols={hallCols} gap={spacing.sm}>
            {communityHalls.map((h) => {
              const active = h.name === activeHall;
              return (
                <TouchableOpacity
                  key={h.id}
                  style={[styles.hallCard, { backgroundColor: colors.card, borderColor: active ? h.accent : colors.border, shadowColor: colors.shadow }]}
                  activeOpacity={0.88}
                  onPress={() => { playFeedback('tap'); setActiveHall(h.name); }}
                >
                  <View style={[styles.hallIcon, { backgroundColor: h.accent + '22' }]}>
                    <Ionicons name={h.icon as any} size={18} color={h.accent} />
                  </View>
                  <Text style={[styles.hallName, { color: colors.navy }]}>{h.name}</Text>
                  <Text style={[styles.hallMembers, { color: colors.muted }]}>{h.members} members</Text>
                </TouchableOpacity>
              );
            })}
          </Grid>
        </View>

        <Container maxWidth={760}>
        <View style={[styles.composeRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.composeAvatar, { backgroundColor: colors.purple[100] }]}>
            <Ionicons name="person" size={15} color={colors.purple[700]} />
          </View>
          <TextInput placeholder={`Post in ${activeHall}...`} placeholderTextColor={colors.muted} style={[styles.composeInput, { color: colors.navy }]} />
        </View>

        {communityPosts.map((p) => (
          <View key={p.id} style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
            <View style={styles.top}>
              <View style={[styles.avatar, { backgroundColor: colors.purple[100] }]}>
                <Text style={[styles.avatarText, { color: colors.purple[700] }]}>{p.author.charAt(0)}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.author, { color: colors.navy }]}>{p.author}</Text>
                <Text style={[styles.meta, { color: colors.muted }]}>{p.hall} · {p.time}</Text>
              </View>
              <TouchableOpacity activeOpacity={0.75} onPress={() => playFeedback('tap')}>
                <Ionicons name="ellipsis-horizontal" size={18} color={colors.muted} />
              </TouchableOpacity>
            </View>
            <Text style={[styles.body, { color: colors.navy }]}>{p.body}</Text>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.action} activeOpacity={0.75} onPress={() => playFeedback('tap')}>
                <Ionicons name="heart-outline" size={18} color={colors.coral[500]} />
                <Text style={[styles.actionText, { color: colors.muted }]}>{p.likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action} activeOpacity={0.75} onPress={() => playFeedback('tap')}>
                <Ionicons name="chatbubble-outline" size={18} color={colors.purple[500]} />
                <Text style={[styles.actionText, { color: colors.muted }]}>{p.comments}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action} activeOpacity={0.75} onPress={() => playFeedback('tap')}>
                <Ionicons name="bookmark-outline" size={18} color={colors.navy} />
                <Text style={[styles.actionText, { color: colors.muted }]}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
        </Container>
      </ScrollView>

      <BottomNav
        active="community"
        onChange={(key) => {
          if (key === 'home') onGo('home');
          if (key === 'subjects') onGo('subjects');
          if (key === 'analytics') onGo('analytics');
          if (key === 'profile') onGo('profile');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.sm },
  heroTitle: { fontFamily: fonts.headingExtraBold, fontSize: 21 },
  heroSub: { fontFamily: fonts.body, fontSize: 12, marginTop: 3, lineHeight: 17 },
  hallRow: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: spacing.sm },
  hallCard: { borderRadius: radius.xl, padding: spacing.md, borderWidth: 1.5, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 10, elevation: 4 },
  hallIcon: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  hallName: { fontFamily: fonts.headingBold, fontSize: 12 },
  hallMembers: { fontFamily: fonts.body, fontSize: 10, marginTop: 2 },
  composeRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginHorizontal: spacing.lg, marginBottom: spacing.md, borderRadius: radius.xl, padding: spacing.sm, borderWidth: 1 },
  composeAvatar: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  composeInput: { flex: 1, fontFamily: fonts.body, fontSize: 12.5 },
  card: { borderRadius: radius.xl, marginHorizontal: spacing.lg, marginBottom: spacing.md, padding: spacing.lg, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.1, shadowRadius: 12, elevation: 4 },
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  avatar: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  avatarText: { fontFamily: fonts.headingBold, fontSize: 13 },
  author: { fontFamily: fonts.headingBold, fontSize: 13 },
  meta: { fontFamily: fonts.body, fontSize: 11 },
  body: { fontFamily: fonts.body, fontSize: 13, lineHeight: 19 },
  actions: { flexDirection: 'row', gap: spacing.xl, marginTop: spacing.md },
  action: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  actionText: { fontFamily: fonts.headingSemi, fontSize: 11 },
});
