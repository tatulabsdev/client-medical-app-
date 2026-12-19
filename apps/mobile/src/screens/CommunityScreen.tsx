import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { communityPosts, communityHalls } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';
import { playFeedback } from '../utils/feedback';

type Props = {
  onGo: (screen: 'home' | 'analytics' | 'profile' | 'plans') => void;
};

export function CommunityScreen({ onGo }: Props) {
  const [activeHall, setActiveHall] = useState('Doubts Hall');

  return (
    <View style={styles.root}>
      <AppHeader title="Community Hall" onProfile={() => onGo('profile')} onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Community Hall</Text>
          <Text style={styles.heroSub}>Join halls, ask doubts, share viva tips & prep with your batch.</Text>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.hallRow}>
          {communityHalls.map((h) => {
            const active = h.name === activeHall;
            return (
              <TouchableOpacity
                key={h.id}
                style={[styles.hallCard, active && { borderColor: h.accent, backgroundColor: '#fff' }]}
                activeOpacity={0.86}
                onPress={() => {
                  playFeedback('tap');
                  setActiveHall(h.name);
                }}
              >
                <View style={[styles.hallIcon, { backgroundColor: h.accent + '18' }]}>
                  <Ionicons name={h.icon as any} size={18} color={h.accent} />
                </View>
                <Text style={styles.hallName}>{h.name}</Text>
                <Text style={styles.hallMembers}>{h.members} members</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <View style={styles.composeRow}>
          <View style={styles.composeAvatar}><Ionicons name="person" size={15} color={colors.purple[700]} /></View>
          <TextInput
            placeholder={`Post in ${activeHall}...`}
            placeholderTextColor={colors.muted}
            style={styles.composeInput}
          />
        </View>

        {communityPosts.map((p) => (
          <View key={p.id} style={styles.card}>
            <View style={styles.top}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{p.author.charAt(0)}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.author}>{p.author}</Text>
                <Text style={styles.meta}>{p.hall} · {p.time}</Text>
              </View>
              <TouchableOpacity activeOpacity={0.75} onPress={() => playFeedback('tap')}>
                <Ionicons name="ellipsis-horizontal" size={18} color={colors.muted} />
              </TouchableOpacity>
            </View>
            <Text style={styles.body}>{p.body}</Text>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.action} activeOpacity={0.75} onPress={() => playFeedback('tap')}>
                <Ionicons name="heart-outline" size={18} color={colors.coral[500]} />
                <Text style={styles.actionText}>{p.likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action} activeOpacity={0.75} onPress={() => playFeedback('tap')}>
                <Ionicons name="chatbubble-outline" size={18} color={colors.purple[500]} />
                <Text style={styles.actionText}>{p.comments}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action} activeOpacity={0.75} onPress={() => playFeedback('tap')}>
                <Ionicons name="bookmark-outline" size={18} color={colors.navy} />
                <Text style={styles.actionText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
      <BottomNav
        active="community"
        onChange={(key) => {
          if (key === 'home') onGo('home');
          if (key === 'analytics') onGo('analytics');
          if (key === 'profile') onGo('profile');
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  hero: { paddingHorizontal: spacing.lg, paddingTop: spacing.md, paddingBottom: spacing.sm },
  heroTitle: { fontFamily: fonts.headingExtraBold, fontSize: 21, color: colors.purple[900] },
  heroSub: { fontFamily: fonts.body, fontSize: 12, color: colors.muted, marginTop: 3, lineHeight: 17 },
  hallRow: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: spacing.sm },
  hallCard: {
    width: 122,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.md,
    borderWidth: 1.5,
    borderColor: colors.border,
    ...shadow.card,
  },
  hallIcon: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  hallName: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.navy },
  hallMembers: { fontFamily: fonts.body, fontSize: 10, color: colors.muted, marginTop: 2 },
  composeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  composeAvatar: {
    width: 34,
    height: 34,
    borderRadius: radius.full,
    backgroundColor: colors.purple[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.headingBold, color: colors.purple[700], fontSize: 13 },
  composeInput: { flex: 1, fontFamily: fonts.body, fontSize: 12.5, color: colors.navy },
  card: {
    backgroundColor: colors.white,
    borderRadius: radius.xl,
    marginHorizontal: spacing.lg,
    marginBottom: spacing.md,
    padding: spacing.lg,
    ...shadow.card,
  },
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    backgroundColor: colors.purple[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  author: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  meta: { fontFamily: fonts.body, fontSize: 11, color: colors.muted },
  body: { fontFamily: fonts.body, fontSize: 13, color: colors.navy, lineHeight: 19 },
  actions: { flexDirection: 'row', gap: spacing.xl, marginTop: spacing.md },
  action: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  actionText: { fontFamily: fonts.bodyMedium, fontSize: 11, color: colors.muted },
});
