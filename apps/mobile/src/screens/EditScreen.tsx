import { useState } from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import AppButton from '../components/AppButton';
import { colors, spacing, typography } from '../theme/tokens';

type Filter = 'Original' | 'Glow' | 'Warm' | 'Rose';

const FILTERS: { name: Filter; color: string; opacity: number }[] = [
  { name: 'Original', color: 'transparent', opacity: 0 },
  { name: 'Glow', color: colors.champagne, opacity: 0.22 },
  { name: 'Warm', color: '#FF9A5A', opacity: 0.18 },
  { name: 'Rose', color: colors.roseGold, opacity: 0.25 },
];

export default function EditScreen({ onHome }: { onHome?: () => void }) {
  const [uri, setUri] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>('Original');
  const [brightness, setBrightness] = useState(0);

  const pickImage = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) { Alert.alert('Permission needed', 'Allow photo access to edit.'); return; }
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.9 });
    if (!res.canceled && res.assets[0]?.uri) { setUri(res.assets[0].uri); setFilter('Original'); setBrightness(0); }
  };

  const saveImage = async () => {
    if (!uri) return;
    const perm = await MediaLibrary.requestPermissionsAsync();
    if (!perm.granted) { Alert.alert('Permission needed', 'Allow gallery save.'); return; }
    try { await MediaLibrary.saveToLibraryAsync(uri); Alert.alert('Saved', 'Photo saved to gallery.'); } catch { Alert.alert('Save failed', 'Could not save photo.'); }
  };

  const clamp = (v: number) => Math.max(-50, Math.min(50, v));

  if (!uri) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Studio</Text>
        <Text style={styles.text}>Pick a photo to glow it up. Filters + Brightness, no AI yet.</Text>
        <AppButton title="Pick Photo" onPress={pickImage} />
        {onHome ? <AppButton title="Back to Home" variant="secondary" onPress={onHome} /> : null}
      </View>
    );
  }

  const f = FILTERS.find(x => x.name === filter)!;
  return (
    <View style={styles.container}>
      <View style={styles.previewWrap}>
        <Image source={{ uri }} style={styles.preview} resizeMode="contain" />
        {f.opacity > 0 ? <View pointerEvents="none" style={[styles.overlay, { backgroundColor: f.color, opacity: f.opacity }]} /> : null}
        {brightness > 0 ? <View pointerEvents="none" style={[styles.overlay, { backgroundColor: '#fff', opacity: brightness / 200 }]} /> : null}
        {brightness < 0 ? <View pointerEvents="none" style={[styles.overlay, { backgroundColor: '#000', opacity: Math.abs(brightness) / 200 }]} /> : null}
      </View>
      <Text style={styles.label}>Filter: {filter}  •  Brightness: {brightness}</Text>
      <View style={styles.chips}>
        {FILTERS.map(x => (
          <TouchableOpacity key={x.name} style={[styles.chip, filter === x.name && styles.chipActive]} onPress={() => setFilter(x.name)}>
            <Text style={[styles.chipText, filter === x.name && styles.chipTextActive]}>{x.name}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <View style={styles.row}>
        <AppButton title="Bright -" variant="secondary" onPress={() => setBrightness(v => clamp(v - 10))} />
        <AppButton title="Bright +" variant="secondary" onPress={() => setBrightness(v => clamp(v + 10))} />
      </View>
      <View style={styles.row}>
        <AppButton title="Reset" variant="secondary" onPress={() => { setFilter('Original'); setBrightness(0); }} />
        <AppButton title="Pick Another" variant="secondary" onPress={pickImage} />
      </View>
      <AppButton title="Save to Gallery" onPress={saveImage} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.plumDeep, padding: spacing.md, gap: spacing.md },
  center: { flex: 1, backgroundColor: colors.plumDeep, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.md },
  title: { fontSize: typography.h2, fontWeight: '700', color: colors.text, textAlign: 'center' },
  text: { fontSize: typography.body, color: colors.textMuted, textAlign: 'center' },
  previewWrap: { flex: 1, backgroundColor: '#000', borderRadius: 16, overflow: 'hidden', position: 'relative' },
  preview: { flex: 1 },
  overlay: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  label: { color: colors.text, textAlign: 'center', fontWeight: '600' },
  chips: { flexDirection: 'row', gap: spacing.sm, justifyContent: 'center', flexWrap: 'wrap' },
  chip: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: 20, backgroundColor: colors.surface2 },
  chipActive: { backgroundColor: colors.champagne },
  chipText: { color: colors.text },
  chipTextActive: { color: '#1A0F1A', fontWeight: '700' },
  row: { flexDirection: 'row', gap: spacing.sm, justifyContent: 'center' },
});
