import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, Platform, Pressable, TextInput, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { AppHeader } from '../components/AppHeader';
import { BottomNav } from '../components/BottomNav';
import { Avatar } from '../components/Avatar';
import { Field } from '../components/Field';
import { GlassButton } from '../components/GlassButton';
import { Container } from '../components/Container';
import { Glass } from '../components/Glass';
import { Reveal } from '../components/Reveal';
import { useShell } from '../context/ShellContext';
import { years } from '../data/mock';
import { useTheme, fonts, radius, spacing } from '../theme';
import { playFeedback } from '../utils/feedback';
import { pickImage } from '../utils/pickImage';

type Props = { onGo: (screen: string) => void };

const LINKS = [
  { key: 'settings', icon: 'settings-outline', label: 'Settings' },
  { key: 'about', icon: 'information-circle-outline', label: 'About us' },
  { key: 'faq', icon: 'help-circle-outline', label: 'FAQs' },
  { key: 'contact', icon: 'mail-outline', label: 'Contact us' },
] as const;

function deviceInfo() {
  if (Platform.OS === 'web' && typeof navigator !== 'undefined') {
    const ua = navigator.userAgent;
    const browser = /Edg\//.test(ua) ? 'Edge' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
    const os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Mac/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Unknown OS';
    return { name: `${browser} on ${os}`, detail: 'Signed in now · this device' };
  }
  return { name: Platform.OS === 'ios' ? 'iPhone' : 'Android phone', detail: 'Signed in now · this device' };
}

export function ProfileScreen({ onGo }: Props) {
  const { colors } = useTheme();
  const { user, updateUser, deleteAccount } = useShell();
  const [open, setOpen] = useState<string | null>('personal');
  const [saved, setSaved] = useState(false);
  const [showDanger, setShowDanger] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const [typed, setTyped] = useState('');
  const dev = deviceInfo();
  const year = years.find((y) => y.id === user.yearId)?.name;

  const toggle = (k: string) => { playFeedback('tap'); setOpen(open === k ? null : k); };

  const Section = ({ k, icon, title, sub, children }: any) => (
    <View style={[styles.sec, { backgroundColor: colors.card, borderColor: open === k ? colors.purple[300] : colors.border, shadowColor: colors.shadow }]}>
      <TouchableOpacity activeOpacity={0.85} onPress={() => toggle(k)} style={styles.secHead}>
        <View style={[styles.secIcon, { backgroundColor: colors.purple[50] }]}><Ionicons name={icon} size={19} color={colors.purple[600]} /></View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.secTitle, { color: colors.navy }]}>{title}</Text>
          <Text style={[styles.secSub, { color: colors.muted }]}>{sub}</Text>
        </View>
        <Ionicons name={open === k ? 'chevron-up' : 'chevron-down'} size={18} color={colors.muted} />
      </TouchableOpacity>
      {open === k && <View style={{ paddingHorizontal: 16, paddingBottom: 16 }}>{children}</View>}
    </View>
  );

  const Info = ({ l, v }: { l: string; v: string }) => (
    <View style={styles.info}><Text style={[styles.infoL, { color: colors.muted }]}>{l}</Text><Text style={[styles.infoV, { color: colors.navy }]}>{v}</Text></View>
  );

  return (
    <View style={[styles.root, { backgroundColor: colors.bg }]}>
      <AppHeader title="Profile" showBack onBack={() => onGo('home')} onProfile={() => {}} onBuy={() => onGo('plans')} />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 130 }}>
        <Container maxWidth={720}>
          {/* hero */}
          <Reveal>
            <View style={[styles.hero, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
              <LinearGradient colors={[colors.purple[100], 'transparent']} style={styles.heroGlow} />
              <TouchableOpacity activeOpacity={0.85} onPress={async () => { const uri = await pickImage(); if (uri) { playFeedback('success'); updateUser({ avatarUri: uri }); } }}>
                <Avatar size={96} online />
                <View style={[styles.cam, { backgroundColor: colors.purple[500], borderColor: colors.card }]}><Ionicons name="camera" size={14} color="#fff" /></View>
              </TouchableOpacity>
              <Text style={[styles.name, { color: colors.navy }]}>{user.name}</Text>
              <Text style={[styles.meta, { color: colors.muted }]}>{year} · {user.college}</Text>
              <View style={styles.badges}>
                <View style={[styles.badge, { backgroundColor: colors.purple[50] }]}><Ionicons name="ribbon" size={12} color={colors.purple[600]} /><Text style={[styles.badgeText, { color: colors.purple[700] }]}>Free Starter</Text></View>
                <View style={[styles.badge, { backgroundColor: colors.coral[50] }]}><Ionicons name="flame" size={12} color={colors.coral[600]} /><Text style={[styles.badgeText, { color: colors.coral[600] }]}>12-day streak</Text></View>
              </View>
              <TouchableOpacity onPress={async () => { const uri = await pickImage(); if (uri) updateUser({ avatarUri: uri }); }} style={{ marginTop: 10 }}>
                <Text style={[styles.change, { color: colors.purple[600] }]}>{user.avatarUri ? 'Change photo' : 'Upload profile photo'}</Text>
              </TouchableOpacity>
              {user.avatarUri && (
                <TouchableOpacity onPress={() => updateUser({ avatarUri: null })} style={{ marginTop: 4 }}>
                  <Text style={[styles.change, { color: colors.muted, fontFamily: fonts.bodyMedium }]}>Remove photo</Text>
                </TouchableOpacity>
              )}
            </View>
          </Reveal>

          {/* detail sections */}
          <Reveal delay={90}>
            <Section k="personal" icon="person-outline" title="My details" sub={`${year} · ${user.phone}`}>
              <Info l="Name" v={user.name} />
              <Info l="Email" v={user.email} />
              <Info l="College" v={user.college} />
              <Info l="Mobile" v={user.phone} />
              <Info l="Batch" v={user.batch} />
              <Text style={[styles.infoL, { color: colors.muted, marginTop: 10, marginBottom: 8 }]}>Registered year</Text>
              <View style={styles.row}>
                {years.map((y) => (
                  <TouchableOpacity key={y.id} onPress={() => { playFeedback('tap'); updateUser({ yearId: y.id }); setSaved(false); }} style={[styles.chip, { backgroundColor: user.yearId === y.id ? colors.purple[500] : colors.cardAlt, borderColor: user.yearId === y.id ? colors.purple[500] : colors.border }]}>
                    <Text style={[styles.chipText, { color: user.yearId === y.id ? '#fff' : colors.navy }]}>{y.name}</Text>
                  </TouchableOpacity>
                ))}
              </View>
              <Text style={[styles.secSub, { color: colors.muted, marginTop: 10 }]}>Name, email, college and mobile are locked. To change them, email support.</Text>
              <GlassButton label={saved ? 'Saved ✓' : 'Save changes'} variant={saved ? 'success' : 'primary'} fullWidth style={{ marginTop: 14 }} onPress={() => { setSaved(true); playFeedback('success'); }} />
            </Section>

            <Section k="device" icon="phone-portrait-outline" title="Device details" sub={dev.name}>
              <Info l="This device" v={dev.name} />
              <Info l="Status" v={dev.detail} />
              <Info l="Biometric login" v="Fingerprint / Face ID enabled" />
            </Section>

            <Section k="plan" icon="ribbon-outline" title="Plan, purchases & offers" sub="Free Starter · upgrade anytime">
              <Info l="Current plan" v="Free Starter" />
              <Info l="Validity" v="No expiry" />
              <Info l="Unlocked" v="Free questions only" />
              <Text style={[styles.infoL, { color: colors.muted, marginTop: 12, marginBottom: 6 }]}>Purchase history</Text>
              <Text style={[styles.secSub, { color: colors.muted }]}>No purchases yet. Your receipts will appear here.</Text>
              <View style={[styles.coupon, { backgroundColor: colors.cardAlt, borderColor: colors.coral[300], marginTop: 12 }]}>
                <View style={{ flex: 1 }}><Text style={[styles.couponCode, { color: colors.coral[600], fontSize: 14 }]}>30% off all subjects</Text><Text style={[styles.secSub, { color: colors.muted }]}>Limited-time offer · ends soon</Text></View>
              </View>
              <GlassButton label="View plans & offers" icon="diamond" variant="primary" fullWidth style={{ marginTop: 12 }} onPress={() => onGo('plans')} />
            </Section>

          </Reveal>

          <Reveal delay={120}>
            <Glass rounded={22} style={{ marginHorizontal: spacing.lg, marginBottom: spacing.md, padding: 16 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                <View style={[styles.secIcon, { backgroundColor: colors.purple[50] }]}><Ionicons name="pricetags-outline" size={19} color={colors.purple[600]} /></View>
                <View style={{ flex: 1 }}><Text style={[styles.secTitle, { color: colors.navy }]}>My coupons</Text><Text style={[styles.secSub, { color: colors.muted }]}>Referral and loyalty rewards · each works once</Text></View>
              </View>
              {[{ c: 'WELCOME20', d: 'Welcome offer · 20% off' }, { c: 'REFER-FRIEND50', d: 'Refer a friend · 50 off' }].map((c) => (
                <View key={c.c} style={[styles.coupon, { backgroundColor: colors.cardAlt, borderColor: colors.purple[300] }]}>
                  <View style={{ flex: 1 }}><Text style={[styles.couponCode, { color: colors.purple[700] }]}>{c.c}</Text><Text style={[styles.secSub, { color: colors.muted }]}>{c.d}</Text></View>
                  <Text style={[styles.couponNote, { color: colors.coral[600] }]}>Use once</Text>
                </View>
              ))}
            </Glass>
          </Reveal>

          {/* shortcuts */}
          <Reveal delay={160}>
            <View style={[styles.menu, { backgroundColor: colors.card, borderColor: colors.border, shadowColor: colors.shadow }]}>
              {LINKS.map((r, i) => (
                <TouchableOpacity key={r.key} activeOpacity={0.8} onPress={() => { playFeedback('tap'); onGo(r.key); }} style={[styles.link, i < LINKS.length - 1 && { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
                  <View style={[styles.secIcon, { backgroundColor: colors.purple[50] }]}><Ionicons name={r.icon as any} size={19} color={colors.purple[600]} /></View>
                  <Text style={[styles.secTitle, { color: colors.navy, flex: 1 }]}>{r.label}</Text>
                  <Ionicons name="chevron-forward" size={17} color={colors.muted} />
                </TouchableOpacity>
              ))}
            </View>
          </Reveal>

          <Reveal delay={200}>
            <Glass rounded={22} style={{ marginHorizontal: spacing.lg, marginTop: spacing.md, overflow: 'hidden' }}>
              <TouchableOpacity activeOpacity={0.85} onPress={() => { playFeedback('tap'); setShowDanger(!showDanger); }} style={styles.link}>
                <View style={[styles.secIcon, { backgroundColor: colors.purple[50] }]}><Ionicons name="shield-checkmark-outline" size={19} color={colors.purple[600]} /></View>
                <Text style={[styles.secTitle, { color: colors.navy, flex: 1 }]}>Privacy & data</Text>
                <Ionicons name={showDanger ? 'chevron-up' : 'chevron-down'} size={17} color={colors.muted} />
              </TouchableOpacity>
              {showDanger && (
                <View style={[styles.dangerWrap, { borderTopColor: colors.border, borderTopWidth: 1, paddingTop: 14, paddingBottom: 16 }]}>
                  <Text style={[styles.dangerNote, { color: colors.muted }]}>Permanently remove your account and all study progress. This cannot be undone.</Text>
                  <TouchableOpacity onPress={() => { setTyped(''); setConfirm(true); }} activeOpacity={0.8} style={[styles.deleteBtn, { borderColor: colors.coral[300], backgroundColor: colors.coral[50] }]}>
                    <Ionicons name="trash-outline" size={16} color={colors.coral[600]} />
                    <Text style={[styles.deleteBtnText, { color: colors.coral[600] }]}>Delete my account</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Glass>
          </Reveal>
        </Container>
      </ScrollView>

      <BottomNav active="home" onChange={(k) => onGo(k)} />

      <Modal transparent visible={confirm} animationType="fade" onRequestClose={() => setConfirm(false)}>
        <View style={[styles.modalBg, { backgroundColor: colors.overlay }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setConfirm(false)} />
          <View style={[styles.modal, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={[styles.mIcon, { backgroundColor: colors.coral[100] }]}><Ionicons name="trash" size={24} color={colors.coral[600]} /></View>
            <Text style={[styles.mTitle, { color: colors.navy }]}>Delete your account?</Text>
            <Text style={[styles.mBody, { color: colors.muted }]}>This permanently deletes your profile, bookmarks, notes, streak and progress. This cannot be undone.</Text>
            <Text style={[styles.mBody, { color: colors.navy, marginTop: 10 }]}>Type <Text style={{ fontFamily: fonts.bodyBold }}>DELETE</Text> to confirm.</Text>
            <TextInput value={typed} onChangeText={setTyped} autoCapitalize="characters" placeholder="DELETE" placeholderTextColor={colors.muted} style={[styles.mInput, { color: colors.navy, backgroundColor: colors.cardAlt, borderColor: colors.border }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]} />
            <View style={{ flexDirection: 'row', gap: 10, marginTop: 16 }}>
              <GlassButton label="Cancel" variant="white" onPress={() => setConfirm(false)} style={{ flex: 1 }} />
              <GlassButton label="Delete" variant="danger" disabled={typed !== 'DELETE'} onPress={() => { setConfirm(false); playFeedback('error'); deleteAccount(); }} style={{ flex: 1 }} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  hero: { margin: spacing.lg, padding: 24, borderRadius: 32, borderWidth: 1, alignItems: 'center', overflow: 'hidden', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.12, shadowRadius: 24, elevation: 6 },
  heroGlow: { position: 'absolute', top: 0, left: 0, right: 0, height: 120 },
  cam: { position: 'absolute', right: 0, bottom: 2, width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', borderWidth: 3 },
  name: { fontFamily: fonts.headingExtraBold, fontSize: 21, marginTop: 14 },
  meta: { fontFamily: fonts.body, fontSize: 12.5, marginTop: 2 },
  badges: { flexDirection: 'row', gap: 8, marginTop: 12 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 99 },
  badgeText: { fontFamily: fonts.headingSemi, fontSize: 11 },
  change: { fontFamily: fonts.headingSemi, fontSize: 12.5 },
  sec: { marginHorizontal: spacing.lg, marginBottom: spacing.md, borderRadius: radius.xl, borderWidth: 1, shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.07, shadowRadius: 12, elevation: 3 },
  secHead: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  secIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  secTitle: { fontFamily: fonts.headingSemi, fontSize: 13.5 },
  secSub: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 1 },
  info: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 },
  infoL: { fontFamily: fonts.bodyMedium, fontSize: 12 },
  infoV: { fontFamily: fonts.bodySemi, fontSize: 12.5, flexShrink: 1, textAlign: 'right' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: 99, borderWidth: 1.5 },
  chipText: { fontFamily: fonts.headingSemi, fontSize: 12 },
  coupon: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: radius.lg, borderWidth: 1.5, borderStyle: 'dashed', marginBottom: 8 },
  couponCode: { fontFamily: fonts.headingExtraBold, fontSize: 15, letterSpacing: 0.5 },
  couponNote: { fontFamily: fonts.bodyBold, fontSize: 11 },
  menu: { marginHorizontal: spacing.lg, marginTop: spacing.sm, borderRadius: radius.xl, borderWidth: 1, overflow: 'hidden', shadowOffset: { width: 0, height: 5 }, shadowOpacity: 0.07, shadowRadius: 12, elevation: 3 },
  link: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12 },
  privacyToggle: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, marginTop: 34, padding: 8 },
  privacyText: { fontFamily: fonts.bodyMedium, fontSize: 11 },
  dangerWrap: { alignItems: 'center', paddingHorizontal: 40, paddingBottom: 6 },
  dangerNote: { fontFamily: fonts.body, fontSize: 11, textAlign: 'center', lineHeight: 16 },
  deleteBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12, paddingHorizontal: 18, paddingVertical: 11, borderRadius: 99, borderWidth: 1 },
  deleteBtnText: { fontFamily: fonts.headingBold, fontSize: 13 },
  deleteLink: { fontFamily: fonts.bodyMedium, fontSize: 11, textDecorationLine: 'underline', marginTop: 8, padding: 6 },
  modalBg: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  modal: { position: 'relative', zIndex: 5, width: '100%', maxWidth: 400, borderRadius: 28, borderWidth: 1, padding: 22, alignItems: 'center' },
  mIcon: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  mTitle: { fontFamily: fonts.headingExtraBold, fontSize: 18 },
  mBody: { fontFamily: fonts.body, fontSize: 13, textAlign: 'center', lineHeight: 19, marginTop: 6 },
  mInput: { width: '100%', height: 46, borderRadius: radius.lg, borderWidth: 1.5, textAlign: 'center', fontFamily: fonts.headingBold, fontSize: 15, letterSpacing: 2, marginTop: 8 },
});
