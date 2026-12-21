import { useRef, useState } from 'react';
import { Alert, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { CameraView, useCameraPermissions, type CameraType, type FlashMode } from 'expo-camera';
import { colors, spacing, typography } from '../theme/tokens';
import Button from '../components/AppButton';

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>('back');
  const [flash, setFlash] = useState<FlashMode>('off');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  if (!permission) {
    return <View style={styles.center}><Text style={styles.text}>Loading camera...</Text></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Camera access needed</Text>
        <Text style={styles.text}>SabiGlow needs camera access to take your glow photos.</Text>
        <Button title="Allow Camera" onPress={requestPermission} />
      </View>
    );
  }

  if (photoUri) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: photoUri }} style={styles.preview} resizeMode="contain" />
        <View style={styles.row}>
          <Button title="Retake" variant="secondary" onPress={() => setPhotoUri(null)} />
          <Button title="Use Photo" onPress={() => Alert.alert('Saved', 'Photo ready for Studio (2C will add editing).')} />
        </View>
      </View>
    );
  }

  const takePhoto = async () => {
    try {
      const photo = await cameraRef.current?.takePictureAsync({ quality: 0.85, skipProcessing: false });
      if (photo?.uri) setPhotoUri(photo.uri);
    } catch {
      Alert.alert('Camera error', 'Could not take photo. Try again.');
    }
  };

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} flash={flash}>
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.pill} onPress={() => setFlash(flash === 'off' ? 'on' : 'off')}>
            <Text style={styles.pillText}>{flash === 'off' ? 'Flash Off' : 'Flash On'}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.pill} onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}>
            <Text style={styles.pillText}>Flip</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.bottomRow}>
          <TouchableOpacity style={styles.shutter} onPress={takePhoto} accessibilityLabel="Take photo" />
        </View>
      </CameraView>
      <Text style={styles.hint}>Tap shutter to capture. Studio editing comes in 2C.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.plumDeep },
  center: { flex: 1, backgroundColor: colors.plumDeep, alignItems: 'center', justifyContent: 'center', padding: spacing.xl, gap: spacing.md },
  title: { fontSize: typography.h2, fontWeight: '700', color: colors.text, textAlign: 'center' },
  text: { fontSize: typography.body, color: colors.textMuted, textAlign: 'center' },
  camera: { flex: 1 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', padding: spacing.md, paddingTop: spacing.xl },
  pill: { backgroundColor: 'rgba(0,0,0,0.55)', paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: 20 },
  pillText: { color: '#fff', fontWeight: '600' },
  bottomRow: { flex: 1, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: spacing.xxl },
  shutter: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.champagne, borderWidth: 4, borderColor: '#fff' },
  preview: { flex: 1, backgroundColor: '#000' },
  row: { flexDirection: 'row', gap: spacing.md, padding: spacing.md, justifyContent: 'center' },
  hint: { color: colors.textMuted, textAlign: 'center', padding: spacing.sm, fontSize: typography.bodySm },
});
