import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing, typography } from '../theme/tokens';
import CameraScreen from '../screens/CameraScreen';
import EditScreen from '../screens/EditScreen';
import HomeScreen from '../screens/HomeScreen';
import MeScreen from '../screens/MeScreen';
import TemplatesScreen from '../screens/TemplatesScreen';
import TrendingScreen from '../screens/TrendingScreen';

type Tab = 'Home' | 'Camera' | 'Edit' | 'Templates' | 'Trending' | 'Me';
const TABS: { key: Exclude<Tab, 'Home'>; label: string; icon: string }[] = [
  { key: 'Camera', label: 'Camera', icon: '📸' },
  { key: 'Edit', label: 'Edit', icon: '✨' },
  { key: 'Templates', label: 'Templates', icon: '🎨' },
  { key: 'Trending', label: 'Trending', icon: '🔥' },
  { key: 'Me', label: 'Me', icon: '👤' },
];

export default function MainTabs() {
  const [tab, setTab] = useState<Tab>('Home');
  const goHome = () => setTab('Home');
  return (
    <View style={styles.wrap}>
      <View style={styles.content}>
        {tab === 'Home' && <HomeScreen onNavigate={(t) => setTab(t as Tab)} onHome={goHome} />}
        {tab === 'Camera' && <CameraScreen onHome={goHome} />}
        {tab === 'Edit' && <EditScreen onHome={goHome} />}
        {tab === 'Templates' && <TemplatesScreen onHome={goHome} />}
        {tab === 'Trending' && <TrendingScreen onHome={goHome} />}
        {tab === 'Me' && <MeScreen onHome={goHome} />}
      </View>
      <View style={styles.bar}>
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <Pressable key={t.key} onPress={() => setTab(t.key)} accessibilityRole="button" accessibilityLabel={t.label} style={styles.tab}>
              <Text style={styles.icon}>{t.icon}</Text>
              <Text style={[styles.label, active && styles.labelActive]}>{t.label}</Text>
              {active && <View style={styles.dot} />}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.plumDeep },
  content: { flex: 1 },
  bar: { flexDirection: 'row', backgroundColor: colors.surface, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm, paddingBottom: spacing.md, paddingHorizontal: spacing.sm },
  tab: { flex: 1, minHeight: 52, alignItems: 'center', justifyContent: 'center' },
  icon: { fontSize: 20 },
  label: { fontSize: typography.caption, color: colors.textMuted, marginTop: 2 },
  labelActive: { color: colors.roseWarm, fontWeight: '700' },
  dot: { width: 6, height: 6, borderRadius: radius.full, backgroundColor: colors.rose, marginTop: 3 },
});
