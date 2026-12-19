import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, fonts, radius, spacing, shadow } from '../theme';

export function StreakCard({ streak = 12, todayGoal = 15, todayDone = 8 }) {
  const { colors } = useTheme();
  const pct = Math.min(100, Math.round((todayDone / todayGoal) * 100));
  const anim = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(anim, { toValue: 1, duration: 650, useNativeDriver: false }).start();
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.08, duration: 900, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 900, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, []);

  const widthInterp = anim.interpolate({ inputRange: [0, 1], outputRange: ['0%', `${pct}%`] });

  return (
    <View style={styles.wrap}>
      <LinearGradient colors={['#A78BFA', '#7C3AED', '#5B21B6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={[styles.gradient, { shadowColor: colors.shadow }]}>
        <View style={styles.gloss} />
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <View style={styles.streakRow}>
              <View style={styles.flameWrap}>
                <Ionicons name="flame" size={13} color="#fff" />
              </View>
              <Text style={styles.streakNum}>{streak}</Text>
              <Text style={styles.streakLabel}>day streak</Text>
            </View>
            <Text style={styles.todayText}>Today {todayDone}/{todayGoal} questions</Text>
            <View style={styles.progressOuter}>
              <Animated.View style={[styles.progressInner, { width: widthInterp }]} />
            </View>
          </View>
          <Animated.View style={[styles.trophyWrap, { transform: [{ scale: pulse }] }]}>
            <Ionicons name="trophy" size={22} color="#fff" />
          </Animated.View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: spacing.lg, marginTop: spacing.md },
  gradient: { borderRadius: radius.xl, padding: spacing.lg, overflow: 'hidden', ...shadow.floating },
  gloss: { position: 'absolute', top: 0, left: 0, right: 0, height: '42%', backgroundColor: 'rgba(255,255,255,0.14)' },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  flameWrap: { width: 24, height: 24, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  streakNum: { fontFamily: fonts.headingExtraBold, fontSize: 20, color: '#fff' },
  streakLabel: { fontFamily: fonts.headingSemi, fontSize: 12, color: '#fff' },
  todayText: { fontFamily: fonts.body, fontSize: 11.5, color: '#F5F3FF', marginBottom: 6 },
  progressOuter: { height: 7, borderRadius: radius.full, backgroundColor: 'rgba(255,255,255,0.3)', overflow: 'hidden' },
  progressInner: { height: '100%', backgroundColor: '#fff', borderRadius: radius.full },
  trophyWrap: { width: 46, height: 46, borderRadius: 23, backgroundColor: 'rgba(255,255,255,0.22)', alignItems: 'center', justifyContent: 'center' },
});
