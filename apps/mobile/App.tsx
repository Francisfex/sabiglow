import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SabiGlow</Text>
      <Text style={styles.subtitle}>Module 1 — Foundation Only</Text>
      <Text style={styles.note}>Camera • Photo Studio • AI • Templates — Coming in later modules</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 8,
  },
  note: {
    fontSize: 14,
    marginTop: 16,
    textAlign: 'center',
    color: '#666',
  },
});
