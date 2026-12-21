import { ScrollView, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import AppHeader from '../components/AppHeader';
import { colors, radius, spacing, typography } from '../theme/tokens';

export default function HomeScreen({ onNavigate, onHome }: { onNavigate: (t: string) => void; onHome: () => void }) {
  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
      <AppHeader onHome={onHome} />
      <Text style={styles.welcome}>Welcome to SabiGlow</Text>
      <Text style={styles.sub}>Your pictures. Your glow. Your status. Made for you, on your phone.</Text>
      <AppCard>
        <Text style={styles.cardTitle}>📸 Camera</Text>
        <Text style={styles.cardText}>Open the camera, try light beauty effects, capture your glow.</Text>
        <View style={styles.btnWrap}><AppButton title="Open Camera" onPress={() => onNavigate('Camera')} /></View>
      </AppCard>
      <AppCard>
        <Text style={styles.cardTitle}>✨ Photo Editor</Text>
        <Text style={styles.cardText}>Import a photo. Adjust Glow, Clarity, Smooth, Warmth. Keep your natural skin tone.</Text>
        <View style={styles.btnWrap}><AppButton title="Edit a Photo" variant="secondary" onPress={() => onNavigate('Edit')} /></View>
      </AppCard>
      <View style={styles.row}>
        <View style={styles.half}><AppCard><Text style={styles.cardTitle}>🎨 Templates</Text><Text style={styles.cardText}>WhatsApp Status, Birthday, Beauty and more.</Text><View style={styles.btnWrap}><AppButton title="Browse" variant="secondary" onPress={() => onNavigate('Templates')} /></View></AppCard></View>
        <View style={styles.half}><AppCard><Text style={styles.cardTitle}>🔥 Trending</Text><Text style={styles.cardText}>Popular looks and status ideas.</Text><View style={styles.btnWrap}><AppButton title="Explore" variant="secondary" onPress={() => onNavigate('Trending')} /></View></AppCard></View>
      </View>
      <Text style={styles.note}>No AI. No payment. No login in Module 2. Everything works offline on your phone.</Text>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.plumDeep },
  content: { padding: spacing.md, paddingBottom: spacing.xxxl, gap: spacing.lg },
  welcome: { fontSize: typography.h1, fontWeight: '800', color: colors.text, paddingHorizontal: spacing.md },
  sub: { fontSize: typography.body, color: colors.textMuted, paddingHorizontal: spacing.md, lineHeight: 22 },
  cardTitle: { fontSize: typography.h3, fontWeight: '700', color: colors.text },
  cardText: { fontSize: typography.bodySm, color: colors.textMuted, marginTop: spacing.sm, lineHeight: 20 },
  btnWrap: { marginTop: spacing.lg },
  row: { flexDirection: 'row', gap: spacing.lg },
  half: { flex: 1 },
  note: { fontSize: typography.caption, color: colors.textMuted, textAlign: 'center', paddingHorizontal: spacing.md },
});
