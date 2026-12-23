import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, radius, spacing, typography, shadows } from '../theme/tokens';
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
  const insets = useSafeAreaInsets();
  const goHome = () => setTab('Home');
  return (
    <View style={styles.wrap}>
      <View style={styles.content}>
        {tab === 'Home' && <HomeScreen onNavigate={(t) => setTab(t as Tab)} onHome={goHome} />}
        {tab === 'Camera' && <CameraScreen />}
        {tab === 'Edit' && <EditScreen onHome={goHome} />}
        {tab === 'Templates' && <TemplatesScreen onHome={goHome} />}
        {tab === 'Trending' && <TrendingScreen onHome={goHome} />}
        {tab === 'Me' && <MeScreen onHome={goHome} />}
      </View>
      <View style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 10) + 6, paddingLeft: insets.left + spacing.sm, paddingRight: insets.right + spacing.sm }]} accessibilityLabel="Bottom navigation">
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <Pressable key={t.key} onPress={() => setTab(t.key)} accessibilityRole="button" accessibilityLabel={t.label} accessibilityState={{ selected: active }} style={[styles.tab, active && styles.tabActive]}>
              <Text style={styles.icon}>{t.icon}</Text>
              <Text style={[styles.label, active && styles.labelActive]}>{t.label}</Text>
              {active && <View style={styles.dot} />}
            </Pressable>
          );
        })}
      </View>
      {tab !== 'Home' && (
        <Pressable onPress={goHome} style={[styles.homeFab, { top: insets.top + 12 }]} accessibilityRole="button" accessibilityLabel="Go to Home">
          <Text style={styles.homeFabText}>🏠 Home</Text>
        </Pressable>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: colors.white },
  content: { flex: 1 },
  bar: { flexDirection: 'row', backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: spacing.sm, ...shadows.card },
  tab: { flex: 1, minHeight: 54, alignItems: 'center', justifyContent: 'center', borderRadius: radius.md },
  tabActive: { backgroundColor: colors.blushLight },
  icon: { fontSize: 21 },
  label: { ...typography.caption, color: colors.greyDark, marginTop: 2, fontWeight: '600' },
  labelActive: { color: colors.pinkDeep, fontWeight: '800' },
  dot: { width: 6, height: 6, borderRadius: radius.pill, backgroundColor: colors.pink, marginTop: 3 },
  homeFab: { position: 'absolute', zIndex: 10, elevation: 5, right: 12, backgroundColor: colors.purpleDeep, paddingHorizontal: 12, paddingVertical: 7, borderRadius: radius.pill, ...shadows.card },
  homeFabText: { color: colors.white, ...typography.caption, fontWeight: '800' },
});
