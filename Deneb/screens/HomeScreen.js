import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, Image, StyleSheet, ActivityIndicator, TouchableOpacity, Modal, TextInput, ImageBackground, Alert} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { FAB } from 'react-native-paper';
import { getSystems, getCelestialBodies, createSystem, createCelestialBody } from '../connections/api';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import * as FileSystem from 'expo-file-system';


export default function SystemScreen() {
  const [selectedSystem, setSelectedSystem] = useState(null);
  const [systems, setSystems] = useState([]);
  const [celestialBodies, setCelestialBodies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [isSystem, setIsSystem] = useState(true);
  const [systemName, setSystemName] = useState('');
  const [celestialName, setCelestialName] = useState('');
  const [celestialType, setCelestialType] = useState('');
  const [celestialNature, setCelestialNature] = useState('');
  const [celestialSize, setCelestialSize] = useState('');
  const [celestialDistance, setCelestialDistance] = useState('');
  const [celestialSystem, setCelestialSystem] = useState(null); // Para seleccionar el sistema al que pertenece
  const [selectedImage, setSelectedImage] = useState(null);
  const [celestialDescription, setCelestialDescription] = useState('');
  const [rotationTime, setRotationTime] = useState('');
  const [translationTime, setTranslationTime] = useState('');
  const [dominantElement, setDominantElement] = useState('');


  useEffect(() => {
    const fetchSystems = async () => {
      try {
        const data = await getSystems();
        setSystems(data);
        setSelectedSystem(data[0]?.id);
      } catch (error) {
        console.error('Error fetching systems:', error);
      }
    };
    fetchSystems();
  }, []);

  useEffect(() => {
    const fetchCelestialBodies = async () => {
      if (selectedSystem) {
        setLoading(true);
        try {
          const data = await getCelestialBodies(selectedSystem);
          setCelestialBodies(data);
          setLoading(false);
        } catch (error) {
          console.error('Error fetching celestial bodies:', error);
          setLoading(false);
        }
      }
    };
    fetchCelestialBodies();
  }, [selectedSystem]);

  const navigation = useNavigation(); 

  const handlePlanetPress = (id) => {
    navigation.navigate('CelestialBodyDetail', { id });
  };

  const handleSave = async () => {
    const data = {
      name: celestialName,
      type: celestialType,
      nature: celestialNature,
      size: celestialSize,
      distanceFromEarth: celestialDistance,
      systemId: celestialSystem,
      image: selectedImage,
      description: celestialDescription,
      rotationTime: rotationTime, // nuevo campo
      translationTime: translationTime, // nuevo campo
      dominantElement: dominantElement, // nuevo campo
    };
  
    console.log('Sending data:', data);
  
    try {
      if (isSystem) {
        await createSystem({ name: systemName });
      } else {
        await createCelestialBody(data);
      }
  
      Alert.alert(
        'Éxito',
        isSystem ? 'Sistema guardado correctamente' : 'Cuerpo celeste guardado correctamente',
        [{ 
          text: 'OK', 
          onPress: async () => {
            setModalVisible(false);
            try {
              const systems = await getSystems();
              setSystems(systems);
  
              if (!isSystem && selectedSystem) {
                const celestialBodies = await getCelestialBodies(selectedSystem);
                setCelestialBodies(celestialBodies);
              }
            } catch (error) {
              console.error('Error fetching updated data:', error);
            }
          }
        }]
      );
    } catch (error) {
      console.error('Error saving:', error);
      Alert.alert(
        'Error',
        'No se pudo guardar. Por favor, inténtelo de nuevo.',
        [{ text: 'OK' }]
      );
    }
  };
  

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.5,
      base64: true, // Esto genera la imagen en formato base64
    });
  
    if (!result.canceled && result.assets && result.assets.length > 0) {
      const selectedAsset = result.assets[0];
      const base64Image = `data:image/png;base64,${selectedAsset.base64}`;
      setSelectedImage(base64Image); // Asigna la imagen base64 al estado
    } else {
      console.log('Imagen no seleccionada.');
    }
  };
  

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Planetas</Text>
      
      <Picker
        selectedValue={selectedSystem}
        style={styles.picker}
        onValueChange={(itemValue) => setSelectedSystem(itemValue)}
      >
        {systems.map(system => (
          <Picker.Item key={system.id} label={system.name} value={system.id} />
        ))}
      </Picker>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <>
          <FlatList
            data={celestialBodies}
            horizontal
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => handlePlanetPress(item.id)}>
                <View style={styles.cardContainer}>
                  <ImageBackground 
                    source={require('../assets/space.jpg')}
                    style={styles.cardBackground}
                    resizeMode='cover'
                  >
                    <Image 
                      source={{ uri: item.image }} 
                      style={styles.cardImage} 
                      resizeMode='cover' 
                    />
                  </ImageBackground>
                </View>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.cardList}
          />

          <FlatList
            data={celestialBodies}
            horizontal
            keyExtractor={item => item.id.toString()}
            renderItem={({ item }) => (
              <TouchableOpacity onPress={() => handlePlanetPress(item.id)}>
                <View style={styles.planetWrapper}>
                  <ImageBackground 
                    source={require('../assets/space.jpg')}
                    style={styles.planetContainer}
                    resizeMode='cover'
                  >
                    <Image source={{ uri: item.image }} 
                    style={styles.planetImage} />
                  </ImageBackground>
                  <Text style={styles.planetName}>{item.name}</Text>
                </View>
              </TouchableOpacity>
            )}
          />
        </>
      )}

<Modal
      animationType="slide"
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => setModalVisible(false)}
    >
      <View style={styles.modalContainer}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>Agregar {isSystem ? 'Sistema' : 'Cuerpo Celeste'}</Text>
          
          <Picker
            selectedValue={isSystem}
            onValueChange={(itemValue) => setIsSystem(itemValue === 'Sistema')}
            style={styles.picker}
          >
            <Picker.Item label="Sistema" value="Sistema" />
            <Picker.Item label="Cuerpo Celeste" value="Cuerpo Celeste" />
          </Picker>

          {!isSystem && (
  <>
    <TextInput
      placeholder="Nombre del Cuerpo Celeste"
      value={celestialName}
      onChangeText={setCelestialName}
      style={styles.input}
    />
    <TextInput
      placeholder="Descripción del Cuerpo Celeste"
      value={celestialDescription}
      onChangeText={setCelestialDescription}
      style={styles.input}
    />
    <Picker
      selectedValue={celestialType}
      onValueChange={setCelestialType}
      style={styles.picker}
    >
      <Picker.Item label="Estrella" value="Estrella" />
      <Picker.Item label="Planeta" value="Planeta" />
      <Picker.Item label="Asteroide" value="Asteroide" />
      <Picker.Item label="Cometa" value="Cometa" />
      <Picker.Item label="Sin identificar" value="Sin identificar" />
    </Picker>
    <Picker
      selectedValue={celestialNature}
      onValueChange={setCelestialNature}
      style={styles.picker}
    >
      <Picker.Item label="Gas" value="Gas" />
      <Picker.Item label="Líquido" value="Líquido" />
      <Picker.Item label="Sólido" value="Sólido" />
      <Picker.Item label="Rocoso" value="Rocoso" />
    </Picker>
    <TextInput
      placeholder="Tamaño en km"
      value={celestialSize}
      onChangeText={setCelestialSize}
      keyboardType="numeric"
      style={styles.input}
    />
    <TextInput
      placeholder="Distancia desde la Tierra (km)"
      value={celestialDistance}
      onChangeText={setCelestialDistance}
      keyboardType="numeric"
      style={styles.input}
    />
    <TextInput
      placeholder="Tiempo de Rotación"
      value={rotationTime}
      onChangeText={setRotationTime}
      style={styles.input}
    />
    <TextInput
      placeholder="Tiempo de Traslación"
      value={translationTime}
      onChangeText={setTranslationTime}
      style={styles.input}
    />
    <Picker
      selectedValue={dominantElement}
      onValueChange={setDominantElement}
      style={styles.picker}
    >
      <Picker.Item label="Hidrógeno" value="Hidrógeno" />
      <Picker.Item label="Helio" value="Helio" />
      <Picker.Item label="Oxígeno" value="Oxígeno" />
      <Picker.Item label="Carbono" value="Carbono" />
      <Picker.Item label="Neón" value="Neón" />
      <Picker.Item label="Magnesio" value="Magnesio" />
      <Picker.Item label="Silicio" value="Silicio" />
      <Picker.Item label="Hierro" value="Hierro" />
    </Picker>
    <Picker
      selectedValue={celestialSystem}
      onValueChange={setCelestialSystem}
      style={styles.picker}
    >
      {systems.map(system => (
        <Picker.Item key={system.id} label={system.name} value={system.id} />
      ))}
    </Picker>
    <TouchableOpacity style={styles.imagePickerButton} onPress={pickImage}>
      <Text style={styles.imagePickerButtonText}>Seleccionar Imagen</Text>
    </TouchableOpacity>
    {selectedImage && (
      <Image
        source={{ uri: selectedImage }}
        style={styles.imagePreview}
      />
    )}
  </>
)}


          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>Guardar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.closeButton} onPress={() => setModalVisible(false)}>
              <Text style={styles.closeButtonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>

      <FAB
        style={styles.fab}
        icon="plus"
        onPress={() => setModalVisible(true)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFF6E5'
  },
  header: {
    fontSize: 40,
    fontWeight: 'bold',
    paddingTop: 50,
    color: '#3C3C3C',
  },
  picker: {
    height: 50,
    marginBottom: 16,
  },
  cardContainer: {
    width: 200,
    height: 300,
    marginRight: 16,
    borderRadius: 8,
    overflow: 'hidden',
  },
  cardBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  planetImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  planetName: {
    fontSize: 16,
    color: '#3C3C3C',
  },
  cardList: {
    marginBottom: 10,
  },
  cardContainer: {
    marginRight: 10,
    borderRadius: 20,
    overflow: 'hidden',
    width: 225,
    height: 350,
    backgroundColor: '#FFE4C4',
  },
  cardBackground: {
    width: '100%',
    height: '100%',
   
  },
  cardImage: {
    width: 600,
    height: 400,
    borderRadius: 20,
  },
  planetWrapper: {
    alignItems: 'center',
    marginHorizontal: 10,
  },
  planetContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 5,
    borderWidth: 2,
    borderColor: '#ddd',
  },
  planetName: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 8,
    width: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    marginBottom: 16,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  imagePickerButton: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
  },
  imagePickerButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  selectedImage: {
    width: 100,
    height: 100,
    marginBottom: 16,
    borderRadius: 8,
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 4,
    alignItems: 'center',
  },
  saveButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  closeButton: {
    marginTop: 10,
    padding: 10,
    alignItems: 'center',
    backgroundColor: 'red',
    borderRadius: 4,
  },
  closeButtonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#2196F3',
  },
  imagePickerButton: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 4,
    marginBottom: 16,
    alignItems: 'center',
  },
  imagePickerButtonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

