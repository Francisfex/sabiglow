import { StyleSheet, Text, View } from 'react-native';
import AppCard from '../components/AppCard';
import AppHeader from '../components/AppHeader';
import { colors, spacing, typography } from '../theme/tokens';
export default function TemplatesScreen({ onHome }: { onHome: () => void }) {
  return (
    <View style={styles.wrap}>
      <AppHeader onHome={onHome} />
      <View style={styles.body}><AppCard>
        <Text style={styles.title}>Templates</Text>
        <Text style={styles.text}>This is a polished preview. The real Templates experience comes in the next stage of Module 2. Nothing here is fake — it is not implemented yet.</Text>
      </AppCard></View>
    </View>
  );
}
const styles = StyleSheet.create({ wrap: { flex: 1, backgroundColor: colors.plumDeep }, body: { padding: spacing.md }, title: { fontSize: typography.h2, fontWeight: '800', color: colors.text }, text: { fontSize: typography.body, color: colors.textMuted, marginTop: spacing.sm, lineHeight: 22 } });
