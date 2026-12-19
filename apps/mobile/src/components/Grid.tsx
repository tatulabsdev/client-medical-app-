import React from 'react';
import { View } from 'react-native';

export function Grid({
  cols,
  gap = 12,
  children,
}: {
  cols: number;
  gap?: number;
  children: React.ReactNode;
}) {
  const items = React.Children.toArray(children);
  const rows: React.ReactNode[][] = [];
  for (let i = 0; i < items.length; i += cols) rows.push(items.slice(i, i + cols));
  return (
    <View>
      {rows.map((row, ri) => (
        <View key={ri} style={{ flexDirection: 'row', gap, marginBottom: gap }}>
          {row.map((child, ci) => (
            <View key={ci} style={{ flex: 1, minWidth: 0 }}>{child}</View>
          ))}
          {Array.from({ length: cols - row.length }).map((_, i) => (
            <View key={`sp-${i}`} style={{ flex: 1 }} />
          ))}
        </View>
      ))}
    </View>
  );
}
