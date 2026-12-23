import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, fonts } from '../theme';
import { GlassButton } from './GlassButton';

export function ConfirmModal({ visible, title, body, confirmLabel = 'Confirm', danger, onConfirm, onCancel }: {
  visible: boolean; title: string; body?: string; confirmLabel?: string; danger?: boolean; onConfirm: () => void; onCancel: () => void;
}) {
  const { colors } = useTheme();
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
      <View style={[styles.bg, { backgroundColor: colors.overlay }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onCancel} />
        <View style={[styles.box, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.icon, { backgroundColor: danger ? colors.coral[100] : colors.purple[50] }]}>
            <Ionicons name={danger ? 'trash' : 'help'} size={24} color={danger ? colors.coral[600] : colors.purple[600]} />
          </View>
          <Text style={[styles.title, { color: colors.navy }]}>{title}</Text>
          {!!body && <Text style={[styles.body, { color: colors.muted }]}>{body}</Text>}
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 18, width: '100%' }}>
            <GlassButton label="Cancel" variant="white" onPress={onCancel} style={{ flex: 1 }} />
            <GlassButton label={confirmLabel} variant={danger ? 'danger' : 'primary'} onPress={onConfirm} style={{ flex: 1 }} />
          </View>
        </View>
      </View>
    </Modal>
  );
}
const styles = StyleSheet.create({
  bg: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  box: { position: 'relative', zIndex: 5, width: '100%', maxWidth: 380, borderRadius: 26, borderWidth: 1, padding: 22, alignItems: 'center' },
  icon: { width: 54, height: 54, borderRadius: 27, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  title: { fontFamily: fonts.headingExtraBold, fontSize: 17, textAlign: 'center' },
  body: { fontFamily: fonts.body, fontSize: 13, textAlign: 'center', marginTop: 6, lineHeight: 19 },
});
