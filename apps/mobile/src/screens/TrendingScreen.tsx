import { useState } from 'react';
import { Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppButton from '../components/AppButton';
import { colors, spacing, typography } from '../theme/tokens';

type Trend = { id: string; title: string; creator: string; likes: number; filter: string; brightness: number };

const INITIAL: Trend[] = [
  { id: '1', title: 'Owambe Gold Glow', creator: '@amara_glows', likes: 1240, filter: 'Warm', brightness: 10 },
  { id: '2', title: 'Soft Glam Sunday', creator: '@tunde_looks', likes: 980, filter: 'Glow', brightness: 10 },
  { id: '3', title: 'Rose Blush Date Night', creator: '@zainab_x', likes: 856, filter: 'Rose', brightness: 0 },
  { id: '4', title: 'Bold Plum Night Out', creator: '@chidi_vibes', likes: 742, filter: 'Rose', brightness: -10 },
  { id: '5', title: 'Fresh Face Morning', creator: '@kemi_daily', likes: 631, filter: 'Original', brightness: 10 },
];

export default function TrendingScreen({ onHome }: { onHome?: () => void }) {
  const [items, setItems] = useState(INITIAL);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const toggleLike = (id: string) => {
    setItems(prev => prev.map(x => x.id === id ? { ...x, likes: x.likes + (liked.has(id) ? -1 : 1) } : x));
    setLiked(prev => { const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  };
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trending</Text>
      <Text style={styles.text}>What Lagos is glowing with right now. Tap ❤️ to like, tap a card to see its preset.</Text>
      <FlatList
        data={items}
        keyExtractor={x => x.id}
        contentContainerStyle={{ gap: spacing.md }}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => Alert.alert(item.title, `By ${item.creator}\nPreset: Filter = ${item.filter} • Brightness = ${item.brightness}\nApply it in Studio.`)} >
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardMeta}>{item.creator} • {item.filter} • Bright {item.brightness}</Text>
            <TouchableOpacity style={styles.likeRow} onPress={() => toggleLike(item.id)}>
              <Text style={styles.likeText}>{liked.has(item.id) ? '❤️' : '🤍'} {item.likes.toLocaleString()}</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />
      {onHome ? <AppButton title="Back to Home" variant="secondary" onPress={onHome} /> : null}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.plumDeep, padding: spacing.md, gap: spacing.md },
  title: { fontSize: typography.h2, fontWeight: '700', color: colors.text },
  text: { fontSize: typography.body, color: colors.textMuted },
  card: { backgroundColor: colors.surface, borderRadius: 16, padding: spacing.md, gap: spacing.sm },
  cardTitle: { color: colors.text, fontWeight: '700', fontSize: typography.body },
  cardMeta: { color: colors.textMuted, fontSize: typography.bodySm },
  likeRow: { alignSelf: 'flex-start', backgroundColor: colors.surface2, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: 20 },
  likeText: { color: colors.text, fontWeight: '600' },
});
