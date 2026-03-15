import * as Camera from 'expo-camera';
import * as Location from 'expo-location';
import { useState } from 'react';

export const useNativeFeatures = () => {
  const [location, setLocation] = useState(null);
  
  // Usamos el hook de permisos de la forma correcta
  const [cameraPermission, requestCamera] = Camera.useCameraPermissions();

  const getMyLocation = async () => {
    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      alert('Permiso de ubicación denegado');
      return;
    }
    let loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);
  };

  const getCameraAccess = async () => {
    // Pedimos el permiso directamente
    await requestCamera();
  };

  return { 
    location, 
    cameraPermission, 
    getMyLocation, 
    getCameraAccess 
  };
};