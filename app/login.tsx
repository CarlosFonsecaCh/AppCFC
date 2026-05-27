import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Image,
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebaseConfig';

import { doc, getDoc } from 'firebase/firestore';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
const handleLogin = async () => {
  Keyboard.dismiss();

  if (!email || !password) {
    alert('Completa todos los campos');
    return;
  }

  try {

    // LOGIN FIREBASE AUTH
    const userCredential =
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

    const uid = userCredential.user.uid;

    // BUSCAR EN FIRESTORE
    const userDoc = await getDoc(
      doc(db, 'usuarios', uid)
    );

    if (!userDoc.exists()) {
      alert('Usuario no encontrado');
      return;
    }

    const data: any = userDoc.data();
    // 🔥 VALIDAR SI ESTÁ ACTIVO
if (data.active === false) {
  alert('Cuenta suspendida');
  return;
}


    // 🔥 ADMIN
    if (data.rol === 1) {

      router.replace('/admin');

    } else {

      // 👤 USUARIO NORMAL
      router.replace('/(tabs)');
    }

  } catch (error: any) {

 

    if (error.code === 'auth/user-not-found') {
      alert('Usuario no existe');

    } else if (
      error.code === 'auth/wrong-password'
    ) {
      alert('Contraseña incorrecta');

    } else if (
      error.code === 'auth/invalid-email'
    ) {
      alert('Correo inválido');

    } else {
      alert('Error al iniciar sesión');
    }
  }
};


  // 🔥 CONTENIDO PRINCIPAL
  const content = (
    <View style={{ flex: 1, backgroundColor: '#050505' }}>

      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require('../assets/logo.png')}
          style={styles.logo}
        />

        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>
          Login below and start using the app
        </Text>
      </View>

      {/* CONTENEDOR */}
      <View style={styles.container}>

        {/* CARD */}
        <View style={styles.card}>

          {/* EMAIL */}
          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={20} color="#888" />
            <TextInput
              placeholder="Email"
              placeholderTextColor="#888"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
            />
          </View>

          {/* PASSWORD */}
          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={20} color="#888" />
            <TextInput
              placeholder="Password"
              placeholderTextColor="#888"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              onSubmitEditing={handleLogin}
              returnKeyType="done"
            />
          </View>

          {/* BOTÓN LOGIN */}
          <TouchableOpacity onPress={handleLogin} style={styles.btn}>
            <Text style={styles.btnText}>Login</Text>
          </TouchableOpacity>

          {/* LINK REGISTER */}
          <TouchableOpacity onPress={() => router.push('/register')}>
            <Text style={styles.link}>New Account</Text>
          </TouchableOpacity>

        </View>
      </View>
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
  header: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 10
  },
  title: {
    color: 'white',
    fontSize: 24
  },
  subtitle: {
    color: '#e01010'
  },
  container: {
    flex: 1,
    backgroundColor: '#eee',
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    alignItems: 'center',
    paddingTop: 20
  },
  card: {
    width: '90%',
    backgroundColor: '#fff',
    borderRadius: 25,
    padding: 20,
    elevation: 10
  },
  inputBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f2f2f2',
    borderRadius: 12,
    paddingHorizontal: 10,
    marginBottom: 15
  },
  input: {
    flex: 1,
    padding: 12
  },
  btn: {
    backgroundColor: '#d90000',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center'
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