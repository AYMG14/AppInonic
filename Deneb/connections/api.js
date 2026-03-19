import axios from 'axios';
import * as FileSystem from 'expo-file-system';

// Configura la URL base de tu API
const api = axios.create({
  baseURL: 'http://192.168.0.116:3000', // Cambia esto por la IP de tu servidor si usas un dispositivo físico
});

// Obtener todos los sistemas
export const getSystems = async () => {
  try {
    const response = await api.get('/system');
    return response.data;
  } catch (error) {
    console.error('Error fetching systems:', error);
    throw error;
  }
};

// Obtener todos los cuerpos celestiales de un sistema específico
export const getCelestialBodies = async (systemId) => {
  try {
    const response = await api.get('/celestialbody', {
      params: { systemId },  // Pasa el systemId como parámetro
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching celestial bodies:', error);
    throw error;
  }
};

// Obtener un cuerpo celeste por su ID
export const getCelestialBodyById = async (id) => {
  try {
    const response = await api.get(`/celestialbody/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching celestial body:', error);
    throw error;
  }
};

// Crear un nuevo cuerpo celeste, incluyendo la carga de una imagen
export const createCelestialBody = async (data) => {
  try {
    const response = await api.post('/celestialbody', data, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error creating celestial body:', error.response ? error.response.data : error.message);
    throw error;
  }
};


// Crear un nuevo sistema
export const createSystem = async (data) => {
  try {
    const response = await api.post('/system', data);
    return response.data;
  } catch (error) {
    console.error('Error creating system:', error);
    throw error;
  }
};
