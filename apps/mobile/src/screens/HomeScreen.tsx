import { ScrollView, StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AppButton from '../components/AppButton';
import AppCard from '../components/AppCard';
import AppHeader from '../components/AppHeader';
import EmptyState from '../components/EmptyState';
import ComingSoon from '../components/ComingSoon';
import { colors, radius, spacing, typography, shadows } from '../theme/tokens';

const FILTERS = [
  { name: 'Glow', desc: 'Soft light', emoji: '✨' },
  { name: 'Warm', desc: 'Golden tone', emoji: '🌅' },
  { name: 'Rose', desc: 'Blush pink', emoji: '🌸' },
  { name: 'Fresh', desc: 'Clean & bright', emoji: '💧' },
];
const TRENDING = [
  { name: 'Birthday Glow', likes: '2.4k' },
  { name: 'Soft Beauty', likes: '1.8k' },
  { name: 'Naija Vibes', likes: '1.5k' },
];

export default function HomeScreen({ onNavigate, onHome }: { onNavigate: (t: string) => void; onHome: () => void }) {
  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
      <AppHeader onHome={onHome} />
      <LinearGradient colors={['#FFF0F5', '#FFE4EE', '#FFFFFF']} style={s.hero}>
        <Image source={require('../../assets/sabiglow-logo.png')} style={s.logo} resizeMode="contain" accessibilityLabel="SabiGlow logo" />
        <Text style={s.welcome}>Welcome to SabiGlow</Text>
        <Text style={s.sub}>Your pictures. Your glow. Your story. Made for you, on your phone.</Text>
        <View style={s.heroBtns}>
          <AppButton title="📸  Open Camera" onPress={() => onNavigate('Camera')} />
          <AppButton title="✨  Edit a Photo" variant="secondary" onPress={() => onNavigate('Edit')} />
        </View>
      </LinearGradient>

      <Text style={s.section}>Create</Text>
      <View style={s.row}>
        <View style={s.half}><AppCard variant="gradient" onPress={() => onNavigate('Templates')} accessibilityLabel="Browse Templates"><Text style={s.cardTitle}>🎨 Templates</Text><Text style={s.cardText}>WhatsApp Status, Birthday, Beauty and more.</Text><Text style={s.link}>Browse →</Text></AppCard></View>
        <View style={s.half}><AppCard variant="blush" onPress={() => onNavigate('Trending')} accessibilityLabel="Explore Trending"><Text style={s.cardTitle}>🔥 Trending</Text><Text style={s.cardText}>Popular looks and status ideas.</Text><Text style={s.link}>Explore →</Text></AppCard></View>
      </View>

      <Text style={s.section}>AI Glow — Coming Soon</Text>
      <ComingSoon label="AI Glow" moduleName="Module 6" />
      <Text style={s.smallNote}>AI enhancement is not available yet. Camera + Edit work today, offline.</Text>

      <Text style={s.section}>Featured Filters</Text>
      <View style={s.row}>
        {FILTERS.map(f => (
          <TouchableOpacity key={f.name} style={s.filter} onPress={() => onNavigate('Edit')} accessibilityLabel={`Try ${f.name} filter in Edit`} accessibilityRole="button">
            <Text style={s.filterEmoji}>{f.emoji}</Text><Text style={s.filterName}>{f.name}</Text><Text style={s.filterDesc}>{f.desc}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={s.section}>Trending Preview</Text>
      {TRENDING.map(t => (
        <TouchableOpacity key={t.name} onPress={() => onNavigate('Trending')} accessibilityRole="button" accessibilityLabel={`View ${t.name} in Trending`}>
          <AppCard><View style={s.trendRow}><Text style={s.cardTitle}>{t.name}</Text><Text style={s.likes}>❤️ {t.likes}</Text></View><Text style={s.cardText}>Tap to explore this look in Trending.</Text></AppCard>
        </TouchableOpacity>
      ))}

      <Text style={s.section}>Video Studio — Coming Soon</Text>
      <ComingSoon label="Video Studio" moduleName="Module 9" />

      <Text style={s.section}>Recent Creations</Text>
      <EmptyState icon="🖼️" title="No creations yet" message="Take a photo or edit one — it will appear here in a future update. Your edits save to your gallery today." />

      <Text style={s.section}>Go Premium — Coming Soon</Text>
      <AppCard variant="gold"><Text style={s.cardTitle}>👑 SabiGlow Premium</Text><Text style={s.cardText}>More filters, templates and AI Glow — coming in Module 10. No payment in this version.</Text><View style={s.btnWrap}><AppButton title="Learn More" variant="gold" onPress={() => onNavigate('Me')} /></View></AppCard>

      <Text style={s.note}>No AI. No payment. No login yet — Module 2 Auth is still to come. Everything works offline on your phone.</Text>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.white },
  content: { padding: spacing.md, paddingBottom: spacing.xxl, gap: spacing.lg },
  hero: { borderRadius: radius.xl, padding: spacing.xl, alignItems: 'center', borderWidth: 1, borderColor: colors.border, ...shadows.card },
  logo: { width: 96, height: 96 },
  welcome: { ...typography.h1, color: colors.purpleDeep, marginTop: spacing.md, textAlign: 'center' },
  sub: { ...typography.body, color: colors.greyDark, textAlign: 'center', marginTop: 6 },
  heroBtns: { width: '100%', gap: spacing.sm, marginTop: spacing.lg },
  section: { ...typography.h3, color: colors.ink, paddingHorizontal: 4, marginTop: 4 },
  row: { flexDirection: 'row', gap: spacing.md, flexWrap: 'nowrap' },
  half: { flex: 1, minWidth: 0, flexBasis: '48%' },
  cardTitle: { ...typography.h3, color: colors.ink },
  cardText: { ...typography.small, color: colors.greyDark, marginTop: 6, lineHeight: 19, flexShrink: 1, flexWrap: 'wrap' },
  link: { ...typography.bodyBold, color: colors.pink, marginTop: 10, flexShrink: 1 },
  smallNote: { ...typography.caption, color: colors.grey, paddingHorizontal: 4 },
  filter: { flex: 1, minWidth: 72, backgroundColor: colors.white, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, padding: spacing.md, alignItems: 'center', ...shadows.card },
  filterEmoji: { fontSize: 22 }, filterName: { ...typography.bodyBold, color: colors.ink, marginTop: 6 }, filterDesc: { ...typography.caption, color: colors.grey, textAlign: 'center' },
  trendRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  likes: { ...typography.small, color: colors.pinkDeep, fontWeight: '700' },
  btnWrap: { marginTop: spacing.lg },
  note: { ...typography.caption, color: colors.greyDark, textAlign: 'center', paddingHorizontal: spacing.md },
});
