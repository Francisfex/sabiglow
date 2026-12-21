import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, spacing, typography } from '../theme/tokens';

export default function AppHeader({ onHome }: { onHome: () => void }) {
  return (
    <View style={styles.wrap}>
      <Pressable onPress={onHome} accessibilityRole="button" accessibilityLabel="Go to Home" style={styles.brand}>
        <Image source={require('../../assets/sabiglow-logo.png')} style={styles.logo} resizeMode="contain" />
        <Text style={styles.name}>SabiGlow</Text>
      </Pressable>
      <Text style={styles.tag}>Your Glow. Your Style. Your Status.</Text>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { paddingHorizontal: spacing.xl, paddingTop: spacing.md, paddingBottom: spacing.sm },
  brand: { flexDirection: 'row', alignItems: 'center' },
  logo: { width: 36, height: 36, borderRadius: 10 },
  name: { fontSize: typography.h2, fontWeight: '800', color: colors.text, marginLeft: spacing.sm },
  tag: { fontSize: typography.caption, color: colors.textMuted, marginTop: 2, marginLeft: 44 },
});
