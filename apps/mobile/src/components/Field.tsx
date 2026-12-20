import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, TextInputProps, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme, fonts, radius } from '../theme';

type Props = TextInputProps & { label: string; icon?: keyof typeof Ionicons.glyphMap; error?: string | null; right?: React.ReactNode };

export function Field({ label, icon, error, right, secureTextEntry, ...rest }: Props) {
  const { colors } = useTheme();
  const [focus, setFocus] = useState(false);
  const [hide, setHide] = useState(!!secureTextEntry);
  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={[styles.label, { color: colors.muted }]}>{label}</Text>
      <View
        style={[
          styles.box,
          { backgroundColor: colors.cardAlt, borderColor: error ? colors.danger : focus ? colors.purple[500] : colors.border },
          focus && { shadowColor: colors.purple[500], shadowOpacity: 0.25, shadowRadius: 10, shadowOffset: { width: 0, height: 3 } },
        ]}
      >
        {icon && <Ionicons name={icon} size={18} color={focus ? colors.purple[500] : colors.muted} />}
        <TextInput
          {...rest}
          secureTextEntry={hide}
          onFocus={(e) => { setFocus(true); rest.onFocus?.(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur?.(e); }}
          placeholderTextColor={colors.muted}
          style={[styles.input, { color: colors.navy }, Platform.OS === 'web' && ({ outlineStyle: 'none' } as any)]}
        />
        {secureTextEntry && (
          <TouchableOpacity onPress={() => setHide(!hide)}>
            <Ionicons name={hide ? 'eye-outline' : 'eye-off-outline'} size={18} color={colors.muted} />
          </TouchableOpacity>
        )}
        {right}
      </View>
      {!!error && <Text style={[styles.err, { color: colors.danger }]}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontFamily: fonts.bodySemi, fontSize: 11.5, marginBottom: 6, marginLeft: 2 },
  box: { flexDirection: 'row', alignItems: 'center', gap: 10, height: 50, paddingHorizontal: 14, borderRadius: radius.lg, borderWidth: 1.5 },
  input: { flex: 1, fontFamily: fonts.bodyMedium, fontSize: 14.5, height: '100%' },
  err: { fontFamily: fonts.body, fontSize: 11.5, marginTop: 4, marginLeft: 2 },
});
