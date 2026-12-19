import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, radius, spacing, shadow } from '../theme';

export function StreakCard({ streak = 12, todayGoal = 15, todayDone = 8 }) {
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
      <LinearGradient
        colors={['#7C3AED', '#9F67FA', '#C4B5FD']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <View style={styles.streakRow}>
              <View style={styles.flameWrap}>
                <Ionicons name="flame" size={13} color={colors.white} />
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
            <Ionicons name="trophy" size={22} color={colors.white} />
          </Animated.View>
        </View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginHorizontal: spacing.lg, marginTop: spacing.md },
  gradient: { borderRadius: radius.xl, padding: spacing.lg, ...shadow.floating },
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  flameWrap: {
    width: 24,
    height: 24,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  streakNum: { fontFamily: fonts.headingExtraBold, fontSize: 20, color: colors.white },
  streakLabel: { fontFamily: fonts.headingSemi, fontSize: 12, color: colors.white },
  todayText: { fontFamily: fonts.body, fontSize: 11.5, color: colors.white, marginBottom: 6 },
  progressOuter: { height: 7, borderRadius: radius.full, backgroundColor: 'rgba(255,255,255,0.3)', overflow: 'hidden' },
  progressInner: { height: '100%', backgroundColor: colors.white, borderRadius: radius.full },
  trophyWrap: {
    width: 46,
    height: 46,
    borderRadius: radius.full,
    backgroundColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
