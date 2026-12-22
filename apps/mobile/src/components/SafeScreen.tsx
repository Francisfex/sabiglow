import { ReactNode } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors } from '../theme/tokens';
export default function SafeScreen({ children, scroll = false, style }: { children: ReactNode; scroll?: boolean; style?: any }) {
  const insets = useSafeAreaInsets();
  const pad = { paddingTop: insets.top, paddingBottom: insets.bottom, paddingLeft: insets.left, paddingRight: insets.right };
  if (scroll) return <ScrollView style={[styles.bg, style]} contentContainerStyle={[styles.content, pad]} showsVerticalScrollIndicator={false}>{children}</ScrollView>;
  return <View style={[styles.bg, styles.content, pad, style]}>{children}</View>;
}
const styles = StyleSheet.create({ bg: { flex: 1, backgroundColor: colors.background }, content: { flexGrow: 1 } });
