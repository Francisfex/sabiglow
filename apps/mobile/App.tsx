import { useCallback, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import BrandIntro from './src/components/BrandIntro';
import MainTabs from './src/navigation/MainTabs';
import { colors } from './src/theme/tokens';
export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const introDone = useRef(false);
  const handleDone = useCallback(() => { if (!introDone.current) { introDone.current = true; setShowIntro(false); } }, []);
  return (
    <SafeAreaProvider>
      <View style={styles.wrap}>
        {showIntro ? <BrandIntro onDone={handleDone} /> : <MainTabs />}
        <StatusBar style="dark" />
      </View>
    </SafeAreaProvider>
  );
}
const styles = StyleSheet.create({ wrap: { flex: 1, backgroundColor: colors.white } });
