import { BarcodeScanningResult, CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { fetchProduct } from '../src/api/fetchProduct';

export default function Index() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedBarcode, setScannedBarcode] = useState<string | null>(null);
  const [openCamera, setOpenCamera] = useState(false);
  const [product, setProduct] = useState<{ name: string; brand: string } | null>(null);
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

  const handleBarcode = async ({ raw }: BarcodeScanningResult) => {
    setOpenCamera(false);
    if (raw) {
      setScannedBarcode(raw);
      console.log(raw);
      const fetchedProduct = await fetchProduct(raw);
      setProduct(fetchedProduct);
    }
  };

  return (
    <View style={styles.container}>
      {openCamera ? (
        <CameraView
          onBarcodeScanned={handleBarcode}
          barcodeScannerSettings={{
            barcodeTypes: ['ean13'],
          }}
          style={styles.camera}
          facing={'back'}
        />
      ) : (
        <Button onPress={() => setOpenCamera(true)} title="Skannaa viivakoodi" />
      )}
      {}
      {product ? (
        <View style={styles.product}>
          <Text style={styles.productText}>Skannattu viivakoodi: {scannedBarcode}</Text>
          <Text style={styles.productText}>Tuote: {product?.name}</Text>
          <Text style={styles.productText}>Merkki: {product?.brand}</Text>
        </View>
      ) : (
        scannedBarcode && (
          <View style={styles.product}>
            <Text style={styles.productText}>Skannattu viivakoodi: {scannedBarcode}</Text>
            <Text style={styles.productText}>Tuotetta ei löytynyt tietokannasta.</Text>
          </View>
        )
      )}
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
  product: {
    position: 'absolute',
    bottom: 64,
    backgroundColor: '#000',
    width: '100%',
  },
  productText: {
    color: '#ffffff',
    textAlign: 'center',
  },
});
