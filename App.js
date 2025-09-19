import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, SafeAreaView } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import * as MediaLibrary from 'expo-media-library';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState(null);
  const [facing, setFacing] = useState('back');
  const [showCamera, setShowCamera] = useState(false);
  const cameraRef = useRef(null);

  useEffect(() => {
    MediaLibrary.requestPermissionsAsync();
  }, []);

  if (!permission)
    return <SafeAreaView style={styles.container}><Text>Cargando permisos...</Text></SafeAreaView>;

  if (!permission.granted)
    return (
      <SafeAreaView style={styles.container}>
        <TouchableOpacity style={styles.mainButton} onPress={requestPermission}>
          <Text style={styles.buttonText}>Pedir permisos</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );

  const takePicture = async () => {
    if (cameraRef.current) {
      const photoData = await cameraRef.current.takePictureAsync();
      setPhoto(photoData.uri);
    }
  };

  const savePicture = async () => {
    if (photo) {
      await MediaLibrary.saveToLibraryAsync(photo);
      setPhoto(null);
      setShowCamera(false);
    }
  };

  if (!showCamera && !photo) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.title}>Hola!</Text>
        <TouchableOpacity style={styles.mainButton} onPress={() => setShowCamera(true)}>
          <Text style={styles.buttonText}>Abrir cámara</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  if (photo) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: photo }} style={styles.preview} />
        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.smallButton} onPress={() => setPhoto(null)}>
            <Text style={styles.buttonText}>Descartar</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.smallButton} onPress={savePicture}>
            <Text style={styles.buttonText}>Guardar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
        <View style={styles.topButtons}>
          <TouchableOpacity
            style={styles.switchButton}
            onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}
          >
            <Text style={styles.buttonText}>Cambiar</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.bottomButtons}>
          <TouchableOpacity onPress={takePicture} style={styles.shutterButton}>
            <Text style={styles.shutterText}>●</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.exitButton} onPress={() => setShowCamera(false)}>
            <Text style={styles.buttonText}>Volver</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff', marginBottom: 30 },
  mainButton: {
    backgroundColor: '#4a90e2',
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: { color: '#fff', fontSize: 16 },
  camera: { flex: 1, width: '100%' },
  topButtons: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    margin: 20,
  },
  switchButton: { backgroundColor: 'rgba(0,0,0,0.3)', padding: 10, borderRadius: 8 },
  bottomButtons: {
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  shutterButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 5,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  shutterText: { color: '#fff', fontSize: 30 },
  exitButton: {
    backgroundColor: '#4a90e2',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  preview: { flex: 0.75, width: '90%', borderRadius: 10, marginTop: 30 },
  buttonsRow: { flexDirection: 'row', marginTop: 20 },
  smallButton: {
    backgroundColor: '#4a90e2',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
    marginHorizontal: 10,
  },
});
