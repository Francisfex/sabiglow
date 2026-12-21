import { Alert, StyleSheet, Text, View } from 'react-native';
import AppButton from '../components/AppButton';
import { colors, spacing, typography } from '../theme/tokens';

export default function MeScreen({ onHome }: { onHome?: () => void }) {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}><Text style={styles.avatarText}>F</Text></View>
      <Text style={styles.name}>Francis Fex</Text>
      <Text style={styles.handle}>@francisfex • Lagos, NG</Text>
      <View style={styles.stats}>
        <View style={styles.stat}><Text style={styles.statNum}>0</Text><Text style={styles.statLabel}>Photos</Text></View>
        <View style={styles.stat}><Text style={styles.statNum}>0</Text><Text style={styles.statLabel}>Likes</Text></View>
        <View style={styles.stat}><Text style={styles.statNum}>0</Text><Text style={styles.statLabel}>Saved</Text></View>
      </View>
      <Text style={styles.text}>Your glow journey starts here. Photos you save in Studio will show up here in a later update.</Text>
      <AppButton title="Edit Profile (Soon)" onPress={() => Alert.alert('Soon', 'Edit Profile comes after visual test.')} />
      <AppButton title="Settings (Soon)" variant="secondary" onPress={() => Alert.alert('Soon', 'Settings comes after visual test.')} />
      {onHome ? <AppButton title="Back to Home" variant="secondary" onPress={onHome} /> : null}
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.plumDeep, padding: spacing.md, gap: spacing.md, alignItems: 'center' },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: colors.champagne, alignItems: 'center', justifyContent: 'center', marginTop: spacing.xl },
  avatarText: { fontSize: 40, fontWeight: '800', color: '#1A0F1A' },
  name: { fontSize: typography.h2, fontWeight: '700', color: colors.text },
  handle: { fontSize: typography.body, color: colors.textMuted },
  stats: { flexDirection: 'row', gap: spacing.md },
  stat: { backgroundColor: colors.surface, borderRadius: 16, padding: spacing.md, alignItems: 'center', minWidth: 92 },
  statNum: { color: colors.text, fontWeight: '800', fontSize: typography.h2 },
  statLabel: { color: colors.textMuted, fontSize: typography.bodySm },
  text: { fontSize: typography.body, color: colors.textMuted, textAlign: 'center' },
});
