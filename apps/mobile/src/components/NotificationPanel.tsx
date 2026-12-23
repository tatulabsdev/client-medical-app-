import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme, fonts, radius } from '../theme';
import { useShell } from '../context/ShellContext';
import { useResponsive } from '../utils/useResponsive';
import { playFeedback } from '../utils/feedback';

export function NotificationPanel() {
  const { colors } = useTheme();
  const { notifOpen, setNotifOpen, notifications, unreadCount, markAllRead, markRead, navigate } = useShell();
  const { isMobile } = useResponsive();
  const insets = useSafeAreaInsets();
  const p = useRef(new Animated.Value(0)).current;

  const [mounted, setMounted] = useState(notifOpen);
  useEffect(() => {
    if (notifOpen) setMounted(true);
    Animated.spring(p, { toValue: notifOpen ? 1 : 0, useNativeDriver: true, damping: 18, stiffness: 220 }).start();
    if (!notifOpen) { const t = setTimeout(() => setMounted(false), 300); return () => clearTimeout(t); }
  }, [notifOpen]);
  if (!mounted) return null;

  const tone = (t: string) =>
    t === 'coral' ? colors.coral[500] : t === 'green' ? colors.success : t === 'blue' ? colors.info : colors.purple[500];

  return (
    <View pointerEvents={notifOpen ? 'auto' : 'none'} style={[StyleSheet.absoluteFill, { zIndex: 95 }]}>
      <Pressable style={StyleSheet.absoluteFill} onPress={() => setNotifOpen(false)} />
      <Animated.View
        style={[
          styles.panel,
          {
            top: insets.top + 66,
            right: isMobile ? 12 : 24,
            left: isMobile ? 12 : undefined,
            width: isMobile ? undefined : 390,
            backgroundColor: colors.card,
            borderColor: colors.border,
            shadowColor: colors.shadow,
            opacity: p,
            transform: [
              { translateY: p.interpolate({ inputRange: [0, 1], outputRange: [-12, 0] }) },
              { scale: p.interpolate({ inputRange: [0, 1], outputRange: [0.96, 1] }) },
            ],
          },
        ]}
      >
        <View style={styles.head}>
          <View>
            <Text style={[styles.title, { color: colors.navy }]}>Notifications</Text>
            <Text style={[styles.sub, { color: colors.muted }]}>{unreadCount ? `${unreadCount} new` : 'You’re all caught up'}</Text>
          </View>
          <TouchableOpacity onPress={() => { playFeedback('tap'); markAllRead(); }} disabled={!unreadCount}>
            <Text style={[styles.mark, { color: unreadCount ? colors.purple[600] : colors.muted }]}>Mark all read</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={{ maxHeight: 420 }} showsVerticalScrollIndicator={false}>
          {notifications.map((n) => (
            <TouchableOpacity
              key={n.id}
              activeOpacity={0.8}
              onPress={() => { markRead(n.id); setNotifOpen(false); if (n.target) navigate(n.target); }}
              style={[styles.item, { borderTopColor: colors.border, backgroundColor: n.read ? 'transparent' : colors.purple[50] }]}
            >
              <View style={[styles.icon, { backgroundColor: tone(n.tone) + '22' }]}>
                <Ionicons name={n.icon as any} size={18} color={tone(n.tone)} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.itemTitle, { color: colors.navy }]}>{n.title}</Text>
                <Text style={[styles.itemBody, { color: colors.muted }]}>{n.body}</Text>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 6 }}>
                <Text style={[styles.time, { color: colors.muted }]}>{n.time}</Text>
                {!n.read && <View style={[styles.dot, { backgroundColor: colors.coral[500] }]} />}
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { position: 'absolute', borderRadius: radius.xxl, borderWidth: 1, overflow: 'hidden', shadowOffset: { width: 0, height: 18 }, shadowOpacity: 0.28, shadowRadius: 36, elevation: 30 },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 17 },
  sub: { fontFamily: fonts.body, fontSize: 12, marginTop: 1 },
  mark: { fontFamily: fonts.headingSemi, fontSize: 12 },
  item: { flexDirection: 'row', gap: 12, padding: 14, borderTopWidth: 1, alignItems: 'flex-start' },
  icon: { width: 38, height: 38, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  itemTitle: { fontFamily: fonts.headingSemi, fontSize: 13 },
  itemBody: { fontFamily: fonts.body, fontSize: 12, marginTop: 2, lineHeight: 17 },
  time: { fontFamily: fonts.bodyMedium, fontSize: 10.5 },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
