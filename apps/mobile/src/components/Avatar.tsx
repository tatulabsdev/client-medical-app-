import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme, fonts } from '../theme';
import { useShell } from '../context/ShellContext';

export function Avatar({ size = 40, online = false }: { size?: number; online?: boolean }) {
  const { colors } = useTheme();
  const { user } = useShell();
  const inner = size - 6;
  return (
    <View
      style={{
        width: size, height: size, borderRadius: size / 2, borderWidth: 2.5, borderColor: colors.card,
        alignItems: 'center', justifyContent: 'center',
        shadowColor: colors.shadow, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 10, elevation: 8,
      }}
    >
      {user.avatarUri ? (
        <Image source={{ uri: user.avatarUri }} style={{ width: inner, height: inner, borderRadius: inner / 2 }} />
      ) : (
        <LinearGradient colors={['#A78BFA', '#7C3AED', '#5B21B6']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ width: inner, height: inner, borderRadius: inner / 2, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ fontFamily: fonts.headingExtraBold, color: '#fff', fontSize: size * 0.4 }}>{user.name.trim().charAt(0).toUpperCase() || 'A'}</Text>
        </LinearGradient>
      )}
      {online && <View style={[styles.dot, { borderColor: colors.card }]} />}
    </View>
  );
}

const styles = StyleSheet.create({
  dot: { position: 'absolute', bottom: -1, right: -1, width: 12, height: 12, borderRadius: 6, backgroundColor: '#22C55E', borderWidth: 2 },
});
