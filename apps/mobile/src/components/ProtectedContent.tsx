import React, { useEffect } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useShell } from '../context/ShellContext';

/**
 * Deters leaks of paid content:
 *  - every screen carries a faint watermark with the student's name and ID, so a leaked
 *    picture can be traced back to the account;
 *  - Android blocks screenshots/screen recording while this is mounted (iOS can only detect);
 *  - on web, text selection and right-click are turned off (a deterrent, not a lock).
 */
export function ProtectedContent({ children }: { children: React.ReactNode }) {
  const { user } = useShell();
  const tag = `${user.name} · ID ${user.phone.replace(/\D/g, '').slice(-4) || '0000'}`;

  useEffect(() => {
    if (Platform.OS === 'web') return;
    let cap: any;
    try { cap = require('expo-screen-capture'); cap.preventScreenCaptureAsync?.('mbbs'); } catch {}
    return () => { try { cap?.allowScreenCaptureAsync?.('mbbs'); } catch {} };
  }, []);

  const webProps: any = Platform.OS === 'web'
    ? { onContextMenu: (e: any) => e.preventDefault(), style: { userSelect: 'none', WebkitUserSelect: 'none' } }
    : {};

  return (
    <View {...webProps} style={[webProps.style, { position: 'relative' }]}>
      {children}
      <View pointerEvents="none" style={[StyleSheet.absoluteFill, { overflow: 'hidden' }]}>
        {Array.from({ length: 18 }).map((_, i) => (
          <Text
            key={i}
            numberOfLines={1}
            style={[styles.mark, { top: 20 + Math.floor(i / 3) * 120, left: (i % 3) * 190 - 20 + (Math.floor(i / 3) % 2) * 60 }]}
          >
            {tag}
          </Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: { position: 'absolute', width: 260, fontSize: 12, fontWeight: '700', color: 'rgba(90,60,160,0.09)', transform: [{ rotate: '-24deg' }] },
});
