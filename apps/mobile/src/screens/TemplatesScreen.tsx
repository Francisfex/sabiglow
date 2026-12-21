import { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppButton from '../components/AppButton';
import { colors, spacing, typography } from '../theme/tokens';

type Template = { id: string; name: string; desc: string; filter: string; brightness: number; swatch: string };

const TEMPLATES: Template[] = [
  { id: 'glow-queen', name: 'Glow Queen', desc: 'High glow, warm light. For selfies that need to pop.', filter: 'Glow', brightness: 20, swatch: '#E8C88A' },
  { id: 'owambe', name: 'Owambe Gold', desc: 'Rich gold + warm. Made for owambe fits and gele.', filter: 'Warm', brightness: 10, swatch: '#FF9A5A' },
  { id: 'soft-glam', name: 'Soft Glam', desc: 'Soft, clean, natural. Everyday glam without overdoing.', filter: 'Glow', brightness: 10, swatch: '#F5D5C0' },
  { id: 'rose-blush', name: 'Rose Blush', desc: 'Rosy cheeks, soft pink tone. Sweet + feminine.', filter: 'Rose', brightness: 0, swatch: '#E8B4B8' },
  { id: 'bold-plum', name: 'Bold Plum', desc: 'Deep plum mood, darker tones. Night-out energy.', filter: 'Rose', brightness: -10, swatch: '#4A1D3A' },
  { id: 'fresh', name: 'Everyday Fresh', desc: 'Clean + bright. No filter drama, just fresh skin.', filter: 'Original', brightness: 10, swatch: '#FFFFFF' },
];

export default function TemplatesScreen({ onHome }: { onHome?: () => void }) {
  const [selected, setSelected] = useState<Template>(TEMPLATES[0]);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Templates</Text>
      <Text style={styles.text}>Pick a look. Tap Use in Studio, then pick your photo in Studio and apply the same Filter + Brightness.</Text>
      <FlatList
        data={TEMPLATES}
        keyExtractor={x => x.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={{ gap: spacing.md }}
        renderItem={({ item }) => (
          <TouchableOpacity style={[styles.card, selected.id === item.id && styles.cardActive]} onPress={() => setSelected(item)}>
            <View style={[styles.swatch, { backgroundColor: item.swatch }]} />
            <Text style={styles.cardName}>{item.name}</Text>
            <Text style={styles.cardMeta}>{item.filter} • Bright {item.brightness > 0 ? `+${item.brightness}` : item.brightness}</Text>
          </TouchableOpacity>
        )}
      />
      <View style={styles.detail}>
        <Text style={styles.detailName}>{selected.name}</Text>
        <Text style={styles.detailDesc}>{selected.desc}</Text>
        <Text style={styles.detailMeta}>Preset: Filter = {selected.filter} • Brightness = {selected.brightness}</Text>
      </View>
      <AppButton title="Use in Studio" onPress={() => Alert.alert('Use in Studio', `Go to Studio tab, pick a photo, then set Filter = ${selected.filter} and Brightness = ${selected.brightness}.`)} />
      {onHome ? <AppButton title="Back to Home" variant="secondary" onPress={onHome} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.plumDeep, padding: spacing.md, gap: spacing.md },
  title: { fontSize: typography.h2, fontWeight: '700', color: colors.text },
  text: { fontSize: typography.body, color: colors.textMuted },
  row: { gap: spacing.md },
  card: { flex: 1, backgroundColor: colors.surface, borderRadius: 16, padding: spacing.md, gap: spacing.sm, borderWidth: 2, borderColor: 'transparent' },
  cardActive: { borderColor: colors.champagne },
  swatch: { height: 64, borderRadius: 12 },
  cardName: { color: colors.text, fontWeight: '700', fontSize: typography.body },
  cardMeta: { color: colors.textMuted, fontSize: typography.bodySm },
  detail: { backgroundColor: colors.surface2, borderRadius: 16, padding: spacing.md, gap: spacing.sm },
  detailName: { color: colors.text, fontWeight: '700', fontSize: typography.h2 },
  detailDesc: { color: colors.textMuted, fontSize: typography.body },
  detailMeta: { color: colors.champagne, fontWeight: '600' },
});
