import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, Button} from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../connections/fireBaseConfig'
import ButtonGradientR from '../components/ButtonGradientR';

const RegisterScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {
    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        navigation.navigate('Home');
      })
      .catch(error => alert(error.message));
  };

  return (
    <View style={styles.maincontainer}>
      <Image
         source={require('../assets/logincover.jpg')}
        style={styles.portada}
      />

      <Text style={styles.titulo}>Hola!</Text>
      <Text style={styles.subtitulo}>Crea aquí tu cuenta!</Text>
      <View style={styles.container}>

        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={styles.input}
        />
        <ButtonGradientR title="Register" onPress={handleRegister} />
        <TouchableOpacity style={styles.crearCuenta} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.link}>¿Ya tienes cuenta? Inicia sesión aquí.</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  maincontainer: {
    backgroundColor: '#FFF6E5',
    flex: 1,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    color: '#34434D',
    fontSize: 75,
    fontWeight: 'bold',
  },
  subtitulo: {
    fontSize: 20,
    color: 'gray',
  },
  input: {
    paddingStart: 30,
    padding: 10,
    width: '80%',
    height: 50,
    marginTop: 20,
    borderRadius: 30,
    borderColor: 'gray',
    borderStyle: 'solid',
    borderWidth: 0.5,
  },
  portada: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  forgotPassword: {
    fontSize: 14,
    color: 'gray',
    marginTop: 20,
  },
  crearCuenta: {
    fontSize: 14,
    color: 'gray',
    marginTop: 80,
  },
  link: {
    color: 'purple',
    textDecorationLine: 'underline',
  },
});

export default RegisterScreen;
