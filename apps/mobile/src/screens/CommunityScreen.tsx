import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Image, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { Container } from '../components/Container';
import { Glass } from '../components/Glass';
import { Reveal } from '../components/Reveal';
import { GlassButton } from '../components/GlassButton';
import { ConfirmModal } from '../components/ConfirmModal';
import { Post, PostTag, useData } from '../context/DataContext';
import { useShell } from '../context/ShellContext';
import { useTheme, fonts, radius, spacing } from '../theme';
import { pickImage } from '../utils/pickImage';
import { playFeedback } from '../utils/feedback';

type Props = { onGo: (s: string) => void };
const TAGS: Record<PostTag, { label: string; color: string }> = {
  doubt: { label: 'Doubt', color: '#EA5E3B' },
  viva: { label: 'Viva', color: '#7C3AED' },
  tip: { label: 'Tip', color: '#0F9D8A' },
};
const REPORT_LIMIT = 3;

function Avatar({ name, size = 40 }: { name: string; size?: number }) {
  const hues = ['#7C3AED', '#0284C7', '#EA5E3B', '#0F9D8A', '#D97706'];
  const c = hues[name.charCodeAt(0) % hues.length];
  return <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: c, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: '#fff', fontFamily: fonts.headingBold, fontSize: size * 0.4 }}>{name.charAt(0)}</Text></View>;
}

function PostCard({ post }: { post: Post }) {
  const { colors } = useTheme();
  const { toggleLike, toggleRepost, toggleSave, reportPost, mutePostAuthor, deletePost, addReply } = useData();
  const [showReplies, setShowReplies] = useState(false);
  const [reply, setReply] = useState('');
  const [menu, setMenu] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [ask, setAsk] = useState<null | 'delete' | 'mute'>(null);
  const tag = TAGS[post.tag];
  const flagged = post.reports >= REPORT_LIMIT && !reveal && !post.mine;

  const Act = ({ icon, on, color, count, onPress }: { icon: string; on?: boolean; color?: string; count?: number; onPress: () => void }) => (
    <TouchableOpacity onPress={() => { playFeedback('tap'); onPress(); }} style={styles.act} hitSlop={6}>
      <Ionicons name={icon as any} size={19} color={on ? color : colors.muted} />
      {count !== undefined && <Text style={[styles.actCount, { color: on ? color : colors.muted }]}>{count}</Text>}
    </TouchableOpacity>
  );

  if (flagged) {
    return (
      <Glass rounded={22} style={[styles.post, { alignItems: 'center' }]}>
        <Ionicons name="shield-half-outline" size={26} color={colors.muted} />
        <Text style={[styles.name, { color: colors.navy, marginTop: 6 }]}>Hidden after reports</Text>
        <Text style={[styles.meta, { color: colors.muted, textAlign: 'center' }]}>Several students flagged this post. A moderator will review it.</Text>
        <TouchableOpacity onPress={() => setReveal(true)} style={{ marginTop: 8, padding: 6 }}><Text style={{ color: colors.purple[600], fontFamily: fonts.headingSemi, fontSize: 12 }}>Show anyway</Text></TouchableOpacity>
      </Glass>
    );
  }

  return (
    <Glass rounded={22} style={[styles.post, menu && { zIndex: 30 }]}>
      {post.reposted && (
        <View style={styles.reposted}><Ionicons name="repeat" size={13} color="#16A34A" /><Text style={[styles.meta, { color: '#16A34A' }]}>You reposted</Text></View>
      )}
      <View style={styles.row}>
        <Avatar name={post.author} />
        <View style={{ flex: 1 }}>
          <View style={styles.nameRow}>
            <Text style={[styles.name, { color: colors.navy }]} numberOfLines={1}>{post.author}</Text>
            <View style={[styles.tag, { backgroundColor: tag.color + '1F' }]}><Text style={[styles.tagText, { color: tag.color }]}>{tag.label}</Text></View>
          </View>
          <Text style={[styles.meta, { color: colors.muted }]}>{post.batch} · {post.time}</Text>
        </View>
        <View style={{ zIndex: 40 }}>
          <TouchableOpacity onPress={() => setMenu(!menu)} hitSlop={8}><Ionicons name="ellipsis-horizontal" size={20} color={colors.muted} /></TouchableOpacity>
          {menu && (
            <View style={[styles.menu, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
              {post.mine ? (
                <TouchableOpacity style={styles.mRow} onPress={() => { setMenu(false); setAsk('delete'); }}><Ionicons name="trash-outline" size={16} color={colors.coral[600]} /><Text style={[styles.mText, { color: colors.coral[600] }]}>Delete my post</Text></TouchableOpacity>
              ) : (
                <>
                  <TouchableOpacity style={styles.mRow} disabled={post.reportedByMe} onPress={() => { reportPost(post.id); setMenu(false); playFeedback('success'); }}>
                    <Ionicons name="flag-outline" size={16} color={colors.navy} /><Text style={[styles.mText, { color: colors.navy }]}>{post.reportedByMe ? 'Reported. Thanks' : 'Report spam or unrelated'}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.mRow} onPress={() => { setMenu(false); setAsk('mute'); }}><Ionicons name="volume-mute-outline" size={16} color={colors.navy} /><Text style={[styles.mText, { color: colors.navy }]}>Mute {post.author.split(' ')[0]}</Text></TouchableOpacity>
                </>
              )}
            </View>
          )}
        </View>
      </View>

      <Text style={[styles.body, { color: colors.navy }]}>{post.body}</Text>
      {!!post.image && <Image source={{ uri: post.image }} style={styles.img} resizeMode="cover" />}

      <View style={[styles.actions, { borderTopColor: colors.border }]}>
        <Act icon="chatbubble-outline" on={showReplies} color={colors.purple[600]} count={post.replies.length} onPress={() => setShowReplies(!showReplies)} />
        <Act icon="repeat" on={post.reposted} color="#16A34A" count={post.reposts} onPress={() => toggleRepost(post.id)} />
        <Act icon={post.liked ? 'heart' : 'heart-outline'} on={post.liked} color="#E11D48" count={post.likes} onPress={() => toggleLike(post.id)} />
        <Act icon={post.saved ? 'bookmark' : 'bookmark-outline'} on={post.saved} color={colors.purple[600]} onPress={() => toggleSave(post.id)} />
      </View>

      {showReplies && (
        <Reveal>
          {post.replies.map((r) => (
            <View key={r.id} style={[styles.replyRow, { borderLeftColor: colors.border }]}>
              <Avatar name={r.author} size={28} />
              <View style={{ flex: 1 }}>
                <Text style={[styles.name, { color: colors.navy, fontSize: 12.5 }]}>{r.author} <Text style={[styles.meta, { color: colors.muted }]}>· {r.time}</Text></Text>
                <Text style={[styles.body, { color: colors.navy, fontSize: 13, marginTop: 2 }]}>{r.body}</Text>
              </View>
            </View>
          ))}
          <View style={[styles.replyBox, { backgroundColor: colors.cardAlt, borderColor: colors.border }]}>
            <TextInput value={reply} onChangeText={setReply} placeholder="Write a reply" placeholderTextColor={colors.muted} style={[styles.replyInput, { color: colors.navy }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]} />
            <TouchableOpacity disabled={reply.trim().length < 2} onPress={() => { addReply(post.id, reply); setReply(''); playFeedback('success'); }}>
              <Ionicons name="send" size={18} color={reply.trim().length < 2 ? colors.muted : colors.purple[500]} />
            </TouchableOpacity>
          </View>
        </Reveal>
      )}

      <ConfirmModal visible={ask === 'delete'} danger title="Delete this post?" confirmLabel="Delete" onCancel={() => setAsk(null)} onConfirm={() => { deletePost(post.id); setAsk(null); }} />
      <ConfirmModal visible={ask === 'mute'} title={`Mute ${post.author}?`} body="You will no longer see their posts." confirmLabel="Mute" onCancel={() => setAsk(null)} onConfirm={() => { mutePostAuthor(post.author); setAsk(null); }} />
    </Glass>
  );
}

export function CommunityScreen({ onGo }: Props) {
  const { colors } = useTheme();
  const { user } = useShell();
  const { posts, mutedAuthors, addPost } = useData();
  const [text, setText] = useState('');
  const [tag, setTag] = useState<PostTag>('doubt');
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => !mutedAuthors.includes(p.author) && (!savedOnly || p.saved) &&
      (!q || [p.body, p.author, ...p.replies.map((r) => r.body)].join(' ').toLowerCase().includes(q)));
  }, [posts, mutedAuthors, query, savedOnly]);

  const submit = () => {
    const res = addPost({ body: text, tag, image });
    if (!res.ok) { setError(res.error ?? ''); playFeedback('error'); return; }
    playFeedback('success'); setText(''); setImage(null); setError('');
  };

  return (
    <View style={styles.root}>
      <AppHeader title="Community Hall" onProfile={() => onGo('profile')} onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }} keyboardShouldPersistTaps="handled">
        <Container maxWidth={680}>
          {/* search + saved */}
          <View style={styles.tools}>
            <View style={[styles.search, { backgroundColor: colors.glassBg, borderColor: colors.glassBorder }]}>
              <Ionicons name="search" size={17} color={colors.muted} />
              <TextInput value={query} onChangeText={setQuery} placeholder="Search the community" placeholderTextColor={colors.muted} style={[styles.searchInput, { color: colors.navy }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]} />
              {!!query && <TouchableOpacity onPress={() => setQuery('')}><Ionicons name="close-circle" size={18} color={colors.muted} /></TouchableOpacity>}
            </View>
            <TouchableOpacity onPress={() => { playFeedback('tap'); setSavedOnly(!savedOnly); }} style={[styles.saved, { backgroundColor: savedOnly ? colors.purple[500] : colors.glassBg, borderColor: savedOnly ? colors.purple[500] : colors.glassBorder }]}>
              <Ionicons name={savedOnly ? 'bookmark' : 'bookmark-outline'} size={17} color={savedOnly ? '#fff' : colors.navy} />
              <Text style={[styles.savedText, { color: savedOnly ? '#fff' : colors.navy }]}>Saved</Text>
            </TouchableOpacity>
          </View>

          {/* composer */}
          {!savedOnly && (
            <Reveal>
              <Glass rounded={24} style={styles.composer}>
                <View style={styles.row}>
                  <Avatar name={user.name} />
                  <TextInput
                    value={text} onChangeText={(v) => { setText(v); setError(''); }} multiline placeholder="Ask a doubt, share a viva tip…" placeholderTextColor={colors.muted}
                    style={[styles.input, { color: colors.navy }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]}
                  />
                </View>
                {!!image && (
                  <View><Image source={{ uri: image }} style={styles.preview} /><TouchableOpacity onPress={() => setImage(null)} style={styles.rm}><Ionicons name="close" size={14} color="#fff" /></TouchableOpacity></View>
                )}
                {!!error && <Text style={{ color: colors.danger, fontFamily: fonts.bodyMedium, fontSize: 12, marginTop: 8 }}>{error}</Text>}
                <View style={styles.composeBar}>
                  <TouchableOpacity onPress={async () => { const u = await pickImage(); if (u) setImage(u); }} style={[styles.photo, { backgroundColor: colors.cardAlt }]}><Ionicons name="image-outline" size={19} color={colors.purple[600]} /></TouchableOpacity>
                  {(Object.keys(TAGS) as PostTag[]).map((t) => (
                    <TouchableOpacity key={t} onPress={() => { playFeedback('tap'); setTag(t); }} style={[styles.tagPick, { backgroundColor: tag === t ? TAGS[t].color : colors.cardAlt, borderColor: tag === t ? TAGS[t].color : colors.border }]}>
                      <Text style={[styles.tagPickText, { color: tag === t ? '#fff' : colors.navy }]}>{TAGS[t].label}</Text>
                    </TouchableOpacity>
                  ))}
                  <View style={{ flex: 1 }} />
                  <GlassButton label="Post" small variant="primary" onPress={submit} disabled={!text.trim() && !image} />
                </View>
                <Text style={[styles.rule, { color: colors.muted }]}>No links or phone numbers. Spam gets hidden automatically after {REPORT_LIMIT} reports.</Text>
              </Glass>
            </Reveal>
          )}

          {/* one feed */}
          <View style={{ paddingHorizontal: spacing.lg, marginTop: 6 }}>
            {shown.map((p, i) => <Reveal key={p.id} delay={Math.min(i, 5) * 55}><PostCard post={p} /></Reveal>)}
            {!shown.length && (
              <Glass rounded={24} style={{ alignItems: 'center', padding: 34, marginTop: 10 }}>
                <Ionicons name={savedOnly ? 'bookmark-outline' : 'search-outline'} size={32} color={colors.purple[400]} />
                <Text style={[styles.name, { color: colors.navy, marginTop: 10 }]}>{savedOnly ? 'No saved posts yet' : 'No messages match'}</Text>
                <Text style={[styles.meta, { color: colors.muted, textAlign: 'center' }]}>{savedOnly ? 'Tap the bookmark on any post to keep it here.' : 'Try a different word.'}</Text>
              </Glass>
            )}
          </View>
        </Container>
      </ScrollView>
      <BottomNav active="community" onChange={(k) => onGo(k)} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  tools: { flexDirection: 'row', gap: 8, paddingHorizontal: spacing.lg, paddingTop: spacing.lg },
  search: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, height: 46, paddingHorizontal: 14, borderRadius: radius.full, borderWidth: 1 },
  searchInput: { flex: 1, fontFamily: fonts.body, fontSize: 13.5 },
  saved: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, height: 46, borderRadius: radius.full, borderWidth: 1 },
  savedText: { fontFamily: fonts.headingSemi, fontSize: 12.5 },
  composer: { margin: spacing.lg, padding: 14 },
  row: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  input: { flex: 1, minHeight: 56, fontFamily: fonts.body, fontSize: 15, paddingTop: 8, textAlignVertical: 'top' },
  preview: { width: '100%', height: 180, borderRadius: 16, marginTop: 10 },
  rm: { position: 'absolute', top: 18, right: 8, width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center' },
  composeBar: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12, flexWrap: 'wrap' },
  photo: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  tagPick: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 99, borderWidth: 1 },
  tagPickText: { fontFamily: fonts.headingSemi, fontSize: 11.5 },
  rule: { fontFamily: fonts.body, fontSize: 11, marginTop: 10 },
  post: { padding: 16, marginBottom: 12 },
  reposted: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8, marginLeft: 4 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { fontFamily: fonts.headingBold, fontSize: 14, flexShrink: 1 },
  meta: { fontFamily: fonts.body, fontSize: 11.5 },
  tag: { paddingHorizontal: 8, paddingVertical: 2, borderRadius: 99 },
  tagText: { fontFamily: fonts.bodyBold, fontSize: 10 },
  body: { fontFamily: fonts.body, fontSize: 14.5, lineHeight: 22, marginTop: 12 },
  img: { width: '100%', height: 220, borderRadius: 16, marginTop: 12 },
  actions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 14, paddingTop: 12, borderTopWidth: 1 },
  act: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, paddingVertical: 4 },
  actCount: { fontFamily: fonts.bodySemi, fontSize: 12.5 },
  menu: { position: 'absolute', top: 26, right: 0, minWidth: 220, borderRadius: 14, borderWidth: 1, zIndex: 80, overflow: 'hidden', shadowOffset: { width: 0, height: 12 }, shadowOpacity: 0.25, shadowRadius: 20, elevation: 20 },
  mRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 13 },
  mText: { fontFamily: fonts.headingSemi, fontSize: 13 },
  replyRow: { flexDirection: 'row', gap: 10, marginTop: 12, paddingLeft: 10, borderLeftWidth: 2 },
  replyBox: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12, paddingHorizontal: 14, height: 44, borderRadius: radius.full, borderWidth: 1 },
  replyInput: { flex: 1, fontFamily: fonts.body, fontSize: 13.5 },
});
