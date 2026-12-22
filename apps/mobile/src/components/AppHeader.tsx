import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing } from '../theme/tokens';
type Props = { title?: string; subtitle?: string; onHome?: () => void; showLogo?: boolean };
export default function AppHeader({ title, subtitle, onHome, showLogo = true }: Props) {
  const insets = useSafeAreaInsets();
  return <View style={[h.wrap, { paddingTop: insets.top + 8 }]}><TouchableOpacity onPress={onHome} accessibilityLabel="Go to Home" accessibilityRole="button" style={h.logoRow}>{showLogo && <Image source={require('../../assets/sabiglow-logo.png')} style={h.logo} resizeMode="contain" accessibilityLabel="SabiGlow logo" />}{title ? <View><Text style={h.title}>{title}</Text>{subtitle ? <Text style={h.sub}>{subtitle}</Text> : null}</View> : null}</TouchableOpacity></View>;
}
const h = StyleSheet.create({ wrap: { backgroundColor: colors.white, paddingHorizontal: spacing.lg, paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: colors.border }, logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 }, logo: { width: 44, height: 44, borderRadius: 22 }, title: { ...typography.h2, color: colors.ink }, sub: { ...typography.caption, color: colors.grey } });
