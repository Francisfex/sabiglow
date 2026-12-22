import { ScrollView, StyleSheet, Text, View, TouchableOpacity, Alert } from 'react-native';
import AppHeader from '../components/AppHeader';
import AppCard from '../components/AppCard';
import EmptyState from '../components/EmptyState';
import ComingSoon from '../components/ComingSoon';
import { colors, radius, spacing, typography, shadows } from '../theme/tokens';

const ROWS = [
  { title: 'Settings', desc: 'Appearance, notifications, language', badge: 'Local only' },
  { title: 'Help & Support', desc: 'FAQs and how to use SabiGlow', badge: '' },
  { title: 'Privacy', desc: 'Your photos stay on your phone in this version', badge: '' },
  { title: 'Account', desc: 'Sign in / sign up — requires Module 2 Auth', badge: 'Coming Soon • Module 2' },
  { title: 'About SabiGlow', desc: 'Version 1.0.0 • Module 3 Design & Navigation', badge: '' },
];

export default function MeScreen({ onHome }: { onHome: () => void }) {
  const showInfo = (title: string, msg: string) => Alert.alert(title, msg);
  return (
    <ScrollView style={s.scroll} contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
      <AppHeader title="Me" subtitle="Your SabiGlow profile" onHome={onHome} />
      <View style={s.profile}>
        <View style={s.avatar}><Text style={s.avatarText}>SG</Text></View>
        <Text style={s.name}>SabiGlow Creator</Text>
        <Text style={s.handle}>Local profile • No account yet</Text>
        <Text style={s.note}>Sign-in, cloud saves and subscriptions arrive with Module 2 + Module 10. Nothing is invented here.</Text>
      </View>
      <View style={s.stats}>
        <View style={s.stat}><Text style={s.statNum}>0</Text><Text style={s.statLabel}>Saved</Text></View>
        <View style={s.stat}><Text style={s.statNum}>0</Text><Text style={s.statLabel}>Favourites</Text></View>
        <View style={s.stat}><Text style={s.statNum}>6</Text><Text style={s.statLabel}>Templates</Text></View>
      </View>

      <Text style={s.section}>Saved Creations</Text>
      <EmptyState icon="🖼️" title="No saved creations yet" message="Photos you save from Camera / Edit are stored in your device gallery today. In-app saved gallery arrives with Module 2." />

      <Text style={s.section}>Favourite Filters</Text>
      <EmptyState icon="✨" title="No favourite filters yet" message="Tap a filter in Edit to try it. Favourites will be saved locally in a future update." />

      <Text style={s.section}>Favourite Templates</Text>
      <EmptyState icon="🎨" title="No favourite templates yet" message="Browse Templates and tap a template to view it. Favourites arrive with Module 2." />

      <Text style={s.section}>Account — Coming Soon</Text>
      <ComingSoon label="Sign in / Sign up" moduleName="Module 2" />

      <Text style={s.section}>More</Text>
      {ROWS.map(r => (
        <TouchableOpacity key={r.title} onPress={() => showInfo(r.title, r.desc)} accessibilityRole="button" accessibilityLabel={r.title}>
          <AppCard><View style={s.row}><View style={s.rowText}><Text style={s.rowTitle}>{r.title}</Text><Text style={s.rowDesc}>{r.desc}</Text></View>{r.badge ? <Text style={s.badge}>{r.badge}</Text> : <Text style={s.chevron}>›</Text>}</View></AppCard>
        </TouchableOpacity>
      ))}
      <Text style={s.footer}>SabiGlow • Module 3 • No account, no cloud data, no subscription in this version.</Text>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: colors.white },
  content: { padding: spacing.md, paddingBottom: spacing.xxl, gap: spacing.lg },
  profile: { alignItems: 'center', backgroundColor: colors.blushLight, borderRadius: radius.xl, padding: spacing.xl, borderWidth: 1, borderColor: colors.border },
  avatar: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.purpleDeep, alignItems: 'center', justifyContent: 'center', ...shadows.card },
  avatarText: { color: colors.white, fontSize: 26, fontWeight: '800' },
  name: { ...typography.h2, color: colors.ink, marginTop: spacing.md },
  handle: { ...typography.small, color: colors.greyDark, marginTop: 2 },
  note: { ...typography.caption, color: colors.greyDark, textAlign: 'center', marginTop: 8 },
  stats: { flexDirection: 'row', gap: spacing.md },
  stat: { flex: 1, backgroundColor: colors.white, borderRadius: radius.lg, padding: spacing.md, alignItems: 'center', borderWidth: 1, borderColor: colors.border, ...shadows.card },
  statNum: { ...typography.h2, color: colors.pinkDeep }, statLabel: { ...typography.small, color: colors.greyDark },
  section: { ...typography.h3, color: colors.ink, paddingHorizontal: 4 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing.md },
  rowText: { flex: 1 }, rowTitle: { ...typography.bodyBold, color: colors.ink }, rowDesc: { ...typography.small, color: colors.greyDark, marginTop: 2 },
  badge: { ...typography.caption, color: colors.purpleDeep, backgroundColor: colors.champagneLight, paddingHorizontal: 8, paddingVertical: 4, borderRadius: radius.pill, fontWeight: '800', overflow: 'hidden' },
  chevron: { fontSize: 22, color: colors.grey },
  footer: { ...typography.caption, color: colors.grey, textAlign: 'center', paddingHorizontal: spacing.md },
});
