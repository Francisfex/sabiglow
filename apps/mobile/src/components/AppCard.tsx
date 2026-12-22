import { ReactNode } from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, radius, shadows, spacing } from '../theme/tokens';
type Props = { children: ReactNode; onPress?: () => void; variant?: 'white' | 'blush' | 'gold' | 'gradient'; style?: any; accessibilityLabel?: string };
export default function AppCard({ children, onPress, variant = 'white', style, accessibilityLabel }: Props) {
  const inner = <View style={[s.inner, variant === 'blush' && s.blush, variant === 'gold' && s.gold]}>{children}</View>;
  const content = variant === 'gradient' ? <LinearGradient colors={['#FFF0F5', '#FFE4EE', '#FFFFFF']} style={[s.card, s.gradient]}>{children}</LinearGradient> : <View style={[s.card, variant === 'blush' && s.blushCard, variant === 'gold' && s.goldCard, style]}>{inner}</View>;
  if (onPress) return <TouchableOpacity onPress={onPress} activeOpacity={0.9} accessibilityLabel={accessibilityLabel} accessibilityRole="button">{content}</TouchableOpacity>;
  return content;
}
const s = StyleSheet.create({ card: { backgroundColor: colors.white, borderRadius: radius.xl, borderWidth: 1, borderColor: colors.border, ...shadows.card, overflow: 'hidden' }, gradient: { borderWidth: 1, borderColor: colors.border }, inner: { padding: spacing.lg }, blush: { backgroundColor: colors.blushLight }, gold: { backgroundColor: colors.champagneLight }, blushCard: { backgroundColor: colors.blushLight }, goldCard: { backgroundColor: colors.champagneLight, borderColor: colors.champagne } });
