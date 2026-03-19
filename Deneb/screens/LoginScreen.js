import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Image, Button } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../connections/fireBaseConfig';
import ButtonGradient from '../components/ButtonGradient';


const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    signInWithEmailAndPassword(auth, email, password)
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
      <Text style={styles.titulo}>Bienvenido a DENEB</Text>
      <Text style={styles.subtitulo}>Ingresa a tu cuenta</Text>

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
        <ButtonGradient title="Login" onPress={handleLogin} />
        <TouchableOpacity style={styles.crearCuenta} onPress={() => navigation.navigate('Register')}>
          <Text style={styles.link}>¿No tienes cuenta? Regístrate aquí</Text>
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
     backgroundColor: '#FFF6E5',
  },
  titulo: {
    color: '#34434D',
    fontSize: 45,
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

export default LoginScreen;
