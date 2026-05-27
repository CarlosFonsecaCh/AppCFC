import { router } from 'expo-router';
import { useState } from 'react';
import {
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';

export default function Register() {
  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [user, setUser] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    Keyboard.dismiss();

    if (!name || !lastname || !user || !email || !password) {
      alert('Completa todos los campos');
      return;
    }

    if (password.length < 6) {
      alert('La contraseña debe tener mínimo 6 caracteres');
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const uid = userCredential.user.uid;

      await setDoc(doc(db, 'usuarios', uid), {
        name,
        lastname,
        user,
        email,
        active: true,
        role: 'user',
        createdAt: new Date()
      });

      alert('Usuario creado correctamente');
      router.replace('/login');

    } catch (error: any) {
      console.log(error);

      if (error.code === 'auth/email-already-in-use') {
        alert('Ese correo ya está registrado');
      } else if (error.code === 'auth/invalid-email') {
        alert('Correo inválido');
      } else {
        alert('Error al registrarse');
      }
    }
  };

  // 🔥 CONTENIDO
  const content = (
    <View style={styles.container}>

      <Text style={styles.title}>Crear Cuenta</Text>

      <TextInput
        placeholder="Nombre"
        placeholderTextColor="#888"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />

      <TextInput
        placeholder="Apellido"
        placeholderTextColor="#888"
        value={lastname}
        onChangeText={setLastname}
        style={styles.input}
      />

      <TextInput
        placeholder="Usuario"
        placeholderTextColor="#888"
        value={user}
        onChangeText={setUser}
        style={styles.input}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor="#888"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#888"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        returnKeyType="done"
        onSubmitEditing={handleRegister}
      />

      <TouchableOpacity onPress={handleRegister} style={styles.btn}>
        <Text style={styles.btnText}>Registrarse</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.replace('/login')}>
        <Text style={styles.link}>Volver al login</Text>
      </TouchableOpacity>

    </View>
  );

  // 🔥 WEB vs MÓVIL
  return Platform.OS === 'web' ? (
    content
  ) : (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      {content}
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    justifyContent: 'center',
    padding: 20
  },
  title: {
    color: 'white',
    fontSize: 26,
    marginBottom: 20,
    textAlign: 'center'
  },
  input: {
    backgroundColor: '#1c1c1e',
    color: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10
  },
  btn: {
    backgroundColor: '#d90000',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10
  },
  btnText: {
    color: 'white',
    fontWeight: 'bold'
  },
  link: {
    color: '#d90000',
    textAlign: 'center',
    marginTop: 15
  }
});