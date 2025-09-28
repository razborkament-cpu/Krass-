import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import { colors, spacing, typography } from '@/theme/tokens';

export type FileKind = 'Документы' | 'Фотографии';

export type FileRow = {
  id: string;
  name: string;
  date: string; // dd.mm.yyyy
  pages: number;
  kind: FileKind;
};

type Props = {
  item: FileRow;
  onOpen?: (item: FileRow) => void;
  onDownload?: (item: FileRow) => void;
  onRename?: (item: FileRow) => void;
  onDelete?: (item: FileRow) => void;
};

export function FileItem({ item, onOpen, onDownload, onRename, onDelete }: Props) {
  const [menu, setMenu] = useState(false);
  return (
    <View style={{ marginHorizontal: spacing.xl, marginBottom: spacing.lg }}>
      <View
        style={{
          backgroundColor: '#D9D9D9',
          borderRadius: 16,
          padding: spacing.lg,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <View style={{ flex: 1, paddingRight: spacing.lg }}>
          <Text style={{ ...typography.h1 }}>{item.name}</Text>
          <Text style={{ ...typography.caption }}>
            {item.date}; страниц: {item.pages}; {item.kind}
          </Text>
        </View>
        <TouchableOpacity onPress={() => setMenu((s) => !s)}>
          <Text style={{ fontSize: 28, color: colors.gray700 }}>←</Text>
        </TouchableOpacity>
      </View>
      {menu && (
        <View
          style={{
            position: 'absolute',
            right: spacing.xl,
            top: -12,
            backgroundColor: colors.black,
            borderRadius: 20,
            padding: spacing.md,
            flexDirection: 'row',
            gap: spacing.lg,
            borderWidth: 1,
            borderColor: colors.white,
          }}
        >
          <Action label="Скачать" onPress={() => onDownload?.(item)} symbol="⤓" />
          <Action label="Переименовать" onPress={() => onRename?.(item)} symbol="A" />
          <Action label="Удалить" onPress={() => onDelete?.(item)} symbol="×" />
        </View>
      )}
    </View>
  );
}

function Action({
  label,
  onPress,
  symbol,
}: {
  label: string;
  onPress?: () => void;
  symbol: string;
}) {
  return (
    <TouchableOpacity onPress={onPress} style={{ alignItems: 'center' }}>
      <View
        style={{
          width: 56,
          height: 56,
          borderRadius: 14,
          borderWidth: 2,
          borderColor: colors.white,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Text style={{ color: colors.white, fontSize: 22, fontWeight: '600' }}>{symbol}</Text>
      </View>
      <Text style={{ color: colors.white, marginTop: 6 }}>{label}</Text>
    </TouchableOpacity>
  );
}
