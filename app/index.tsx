import { BarcodeScanningResult, CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function Index() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedBarcode, setScannedBarcode] = useState<string | null>(null);

  if (!permission) {
    // Camera permissions are still loading.
    return <View />;
  }

  if (!permission.granted) {
    // Camera permissions are not granted yet.
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  const handleBarcode = ({ raw }: BarcodeScanningResult) => {
    setScannedBarcode(raw ?? null);
  };

  return (
    <View style={styles.container}>
      <CameraView
        onBarcodeScanned={handleBarcode}
        barcodeScannerSettings={{
          barcodeTypes: ['ean13'],
        }}
        style={styles.camera}
        facing={'back'}
      />
      {scannedBarcode && <Text style={styles.barcode}>Viivakoodi: {scannedBarcode}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  barcode: {
    position: 'absolute',
    bottom: 64,
    flexDirection: 'row',
    textAlign: 'center',
    backgroundColor: '#000',
    color: '#ffffff',
    width: '100%',
  },
});
