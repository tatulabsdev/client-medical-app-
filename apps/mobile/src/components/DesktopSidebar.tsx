import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '../theme';
import { SidebarContent } from './SidebarContent';
import { Subject } from '../data/mock';

type Props = { onNavigate: (target: string, subject?: Subject) => void; activeKey?: string };

export function DesktopSidebar({ onNavigate, activeKey }: Props) {
  const { colors } = useTheme();
  return (
    <View style={[styles.rail, { backgroundColor: colors.card, borderRightColor: colors.border }]}>
      <SidebarContent onNavigate={onNavigate} activeKey={activeKey} />
    </View>
  );
}

const styles = StyleSheet.create({
  rail: {
    width: 280,
    borderRightWidth: 1,
    paddingHorizontal: 14,
    paddingTop: 18,
    paddingBottom: 16,
  },
});
