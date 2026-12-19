import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { communityPosts } from '../data/mock';
import { colors, fonts, radius, spacing, shadow } from '../theme';

type Props = {
  onGo: (screen: 'home' | 'analytics' | 'profile' | 'plans') => void;
};

export function CommunityScreen({ onGo }: Props) {
  return (
    <View style={styles.root}>
      <AppHeader title="Community" onProfile={() => onGo('profile')} onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Learn together</Text>
          <Text style={styles.heroSub}>Ask doubts, share viva tips, help your batch.</Text>
        </View>

        <View style={styles.composeRow}>
          <View style={styles.composeAvatar}><Text style={styles.avatarText}>A</Text></View>
          <TextInput
            placeholder="Ask a doubt or share a tip..."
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
                <Text style={styles.meta}>{p.batch} · {p.time}</Text>
              </View>
              <TouchableOpacity activeOpacity={0.7}>
                <Ionicons name="ellipsis-horizontal" size={18} color={colors.muted} />
              </TouchableOpacity>
            </View>
            <Text style={styles.body}>{p.body}</Text>
            <View style={styles.actions}>
              <TouchableOpacity style={styles.action} activeOpacity={0.7}>
                <Ionicons name="heart-outline" size={18} color={colors.coral[500]} />
                <Text style={styles.actionText}>{p.likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action} activeOpacity={0.7}>
                <Ionicons name="chatbubble-outline" size={18} color={colors.purple[500]} />
                <Text style={styles.actionText}>{p.comments}</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.action} activeOpacity={0.7}>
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
  hero: { padding: spacing.lg },
  heroTitle: { fontFamily: fonts.headingExtraBold, fontSize: 22, color: colors.purple[900] },
  heroSub: { fontFamily: fonts.body, fontSize: 13, color: colors.muted, marginTop: 4 },
  composeRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    marginHorizontal: spacing.lg, marginBottom: spacing.lg,
    backgroundColor: colors.white, borderRadius: radius.xl, padding: spacing.sm,
    borderWidth: 1, borderColor: colors.border,
  },
  composeAvatar: {
    width: 36, height: 36, borderRadius: radius.full,
    backgroundColor: colors.purple[100], alignItems: 'center', justifyContent: 'center',
  },
  avatarText: { fontFamily: fonts.headingBold, color: colors.purple[700], fontSize: 13 },
  composeInput: { flex: 1, fontFamily: fonts.body, fontSize: 13, color: colors.navy },
  card: {
    backgroundColor: colors.white, borderRadius: radius.xl,
    marginHorizontal: spacing.lg, marginBottom: spacing.md,
    padding: spacing.lg, ...shadow.card,
  },
  top: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, marginBottom: spacing.sm },
  avatar: {
    width: 38, height: 38, borderRadius: radius.full,
    backgroundColor: colors.purple[100], alignItems: 'center', justifyContent: 'center',
  },
  author: { fontFamily: fonts.headingSemi, fontSize: 13, color: colors.navy },
  meta: { fontFamily: fonts.body, fontSize: 11, color: colors.muted },
  body: { fontFamily: fonts.body, fontSize: 13, color: colors.navy, lineHeight: 20 },
  actions: { flexDirection: 'row', gap: spacing.xl, marginTop: spacing.md },
  action: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  actionText: { fontFamily: fonts.bodyMedium, fontSize: 11, color: colors.muted },
});
