import React, { useState, useEffect } from 'react';
import { View, Text, Image, ImageBackground, StyleSheet, ActivityIndicator, TouchableOpacity } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { getCelestialBodyById } from '../connections/api';

export default function CelestialBodyDetails({ route }) {
  const { id } = route.params;
  const [celestialBody, setCelestialBody] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    const fetchCelestialBody = async () => {
      try {
        const data = await getCelestialBodyById(id);
        setCelestialBody(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching celestial body:', error);
        setLoading(false);
      }
    };

    fetchCelestialBody();
  }, [id]);

  const getNatureIcon = (nature) => {
    switch (nature) {
      case 'Gas':
        return <Icon name="weather-windy" size={30} color="#4F8EF7" />;
      case 'Líquido':
        return <Icon name="water" size={30} color="#4F8EF7" />;
      case 'Sólido':
        return <Icon name="cube-outline" size={30} color="#4F8EF7" />;
      case 'Rocoso':
        return <Icon name="terrain" size={30} color="#4F8EF7" />;
      default:
        return null;
    }
  };

  const getElementIcon = (element) => {
    switch (element) {
      case 'Hidrógeno':
        return <Icon name="alpha-h-box" size={30} color="#00BFFF" />;
      case 'Helio':
        return <Icon name="alpha-he-box" size={30} color="#FFD700" />;
      case 'Oxígeno':
        return <Icon name="alpha-o-box" size={30} color="#FF4500" />;
      case 'Carbono':
        return <Icon name="alpha-c-box" size={30} color="#A9A9A9" />;
      case 'Neón':
        return <Icon name="alpha-ne-box" size={30} color="#FF69B4" />;
      case 'Magnesio':
        return <Icon name="alpha-mg-box" size={30} color="#8A2BE2" />;
      case 'Silicio':
        return <Icon name="alpha-si-box" size={30} color="#D2691E" />;
      case 'Hierro':
        return <Icon name="alpha-fe-box" size={30} color="#B22222" />;
      default:
        return null;
    }
  };

  if (loading) {
    return <ActivityIndicator size="large" />;
  }

  if (!celestialBody) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Celestial Body not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Imagen de fondo como portada */}
      <ImageBackground 
        source={require('../assets/space.jpg')} 
        style={styles.imageBackground} 
      >
        {/* Botón de retroceso */}
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-left" size={30} color="#fff" />
        </TouchableOpacity>

        {/* Imagen del planeta */}
        <Image 
          source={{ uri: celestialBody.image }} 
          style={styles.image} 
          resizeMode='contain' 
        />
      </ImageBackground>

      <Text style={styles.title}>{celestialBody.name}</Text>

      <View style={styles.natureContainer}>
        <Text style={styles.label}>Nature: </Text>
        {getNatureIcon(celestialBody.nature)}
      </View>

      <View style={styles.elementContainer}>
        <Text style={styles.label}>Dominant Element: </Text>
        {getElementIcon(celestialBody.dominantElement)}
      </View>

      <Text style={styles.label}>Type: {celestialBody.type}</Text>
      <Text style={styles.label}>Size: {celestialBody.size} km</Text>
      <Text style={styles.label}>Distance from Earth: {celestialBody.distanceFromEarth} km</Text>

      {/* Campos adicionales de Rotación y Traslación */}
      {celestialBody.rotationTime && (
        <Text style={styles.label}>Rotation Time: {celestialBody.rotationTime}</Text>
      )}
      {celestialBody.translationTime && (
        <Text style={styles.label}>Translation Time: {celestialBody.translationTime}</Text>
      )}

      <Text style={styles.description}>{celestialBody.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF6E5'
  },
  imageBackground: {
    width: '100%',
    height: 350, // Ajusta el tamaño para que abarque la parte superior como portada
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 40,
    left: 20,
    zIndex: 10,
  },
  image: {
    width: 150,
    height: 150,
    marginBottom: 20,
    borderRadius: 75, // Para que la imagen del planeta sea circular
    zIndex: 1, // Asegura que la imagen esté por encima de la portada
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 20, // Espacio para separar el título de la portada
    paddingHorizontal: 20,
  },
  description: {
    fontSize: 16,
    marginTop: 20,
    paddingHorizontal: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 5,
    paddingHorizontal: 20,
  },
  natureContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  elementContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  errorText: {
    fontSize: 18,
    color: 'red',
  },
});
