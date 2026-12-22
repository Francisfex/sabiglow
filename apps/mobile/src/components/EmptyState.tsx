import { View, Text, StyleSheet } from 'react-native';
import { colors, typography, spacing } from '../theme/tokens';
export default function EmptyState({ icon = '✨', title, message }: { icon?: string; title: string; message: string }) {
  return <View style={s.wrap} accessibilityLabel={title}><Text style={s.icon}>{icon}</Text><Text style={s.title}>{title}</Text><Text style={s.msg}>{message}</Text></View>;
}
const s = StyleSheet.create({ wrap: { alignItems: 'center', padding: spacing.xl, backgroundColor: colors.blushLight, borderRadius: 18, borderWidth: 1, borderColor: colors.border }, icon: { fontSize: 32, marginBottom: 8 }, title: { ...typography.h3, color: colors.ink, textAlign: 'center' }, msg: { ...typography.body, color: colors.greyDark, textAlign: 'center', marginTop: 6 } });
