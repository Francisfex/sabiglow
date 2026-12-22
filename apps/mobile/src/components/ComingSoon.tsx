import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing, radius } from '../theme/tokens';
export default function ComingSoon({ label, moduleName }: { label: string; moduleName: string }) {
  return <View style={s.wrap} accessibilityLabel={`${label} coming soon`}><Text style={s.badge}>COMING SOON • {moduleName}</Text><Text style={s.label}>{label}</Text><Text style={s.sub}>This feature is not available yet. It will arrive in its own module.</Text></View>;
}
const s = StyleSheet.create({ wrap: { backgroundColor: colors.champagneLight, borderRadius: radius.lg, padding: spacing.lg, borderWidth: 1, borderColor: colors.champagne, alignItems: 'center' }, badge: { ...typography.caption, color: colors.purpleDeep, fontWeight: '800', letterSpacing: 1 }, label: { ...typography.h3, color: colors.ink, marginTop: 6 }, sub: { ...typography.small, color: colors.greyDark, textAlign: 'center', marginTop: 4 } });
