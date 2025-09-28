import React from 'react';
import { View, FlatList, Alert, StatusBar } from 'react-native';

import { FAB } from '@/components/FAB';
import { FileItem, FileRow } from '@/components/FileItem';
import { Header } from '@/components/Header';
import { colors } from '@/theme/tokens';

const DATA: FileRow[] = [
  { id: '1', name: 'Адские игрища.pdf', date: '23.10.2024', pages: 666, kind: 'Документы' },
  { id: '2', name: 'сасать америка.docx', date: '23.10.2024', pages: 923, kind: 'Документы' },
  { id: '3', name: 'мгаилауг...руии.docx', date: '23.10.2024', pages: 32, kind: 'Документы' },
  { id: '4', name: '10e - топ.jpeg', date: '23.10.2024', pages: 1, kind: 'Фотографии' },
];

export default function PrintScreen() {
  return (
    <View style={{ flex: 1, backgroundColor: colors.black }}>
      <StatusBar barStyle="light-content" />
      <Header />
      <FlatList
        data={DATA}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => (
          <FileItem
            item={item}
            onDownload={() => Alert.alert('Скачать', item.name)}
            onRename={() => Alert.alert('Переименовать', item.name)}
            onDelete={() => Alert.alert('Удалить', item.name)}
          />
        )}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      <FAB onPress={() => Alert.alert('Добавить файл')} />
    </View>
  );
}
