import { Pressable, StyleSheet, Text } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/tokens';

export default function AppButton({ title, onPress, variant = 'primary' }: { title: string; onPress: () => void; variant?: 'primary' | 'secondary' }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" style={[styles.btn, variant === 'primary' ? styles.primary : styles.secondary]}>
      <Text style={[styles.label, variant === 'primary' ? styles.labelPrimary : styles.labelSecondary]}>{title}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  btn: { minHeight: 48, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xl },
  primary: { backgroundColor: colors.rose },
  secondary: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.border },
  label: { fontSize: typography.body, fontWeight: '700' },
  labelPrimary: { color: colors.white },
  labelSecondary: { color: colors.text },
});
