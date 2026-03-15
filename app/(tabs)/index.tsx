import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { useNativeFeatures } from '../../src/hooks/useNativeFeatures';

export default function HomeScreen() {
  const { location, cameraPermission, getMyLocation, getCameraAccess } = useNativeFeatures();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mi Taller Nativo</Text>
      
      <View style={styles.card}>
        <Button title="Obtener Mi Ubicación" onPress={getMyLocation} color="#2196F3" />
        {location && (
          <Text style={styles.result}>Lat: {location.latitude.toFixed(4)} | Lon: {location.longitude.toFixed(4)}</Text>
        )}
      </View>

      <View style={styles.card}>
        <Button title="Probar Cámara" onPress={getCameraAccess} color="#4CAF50" />
        <Text style={styles.result}>Permiso: {cameraPermission?.granted ? "✅" : "❌"}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30 },
  card: { width: '80%', marginBottom: 20, padding: 10, backgroundColor: '#f9f9f9', borderRadius: 10 }
});