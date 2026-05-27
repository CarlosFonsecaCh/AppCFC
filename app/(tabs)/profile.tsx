import { auth, db, storage } from '@/firebaseConfig';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';

import {
  Alert,
  Image,
  Keyboard,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from 'react-native';

import { deleteUser } from 'firebase/auth';

import {
  deleteDoc,
  doc,
  getDoc,
  updateDoc
} from 'firebase/firestore';

import {
  getDownloadURL,
  ref,
  uploadBytes
} from 'firebase/storage';

export default function Profile() {
  const uid = auth.currentUser?.uid;

  const [name, setName] = useState('');
  const [lastname, setLastname] = useState('');
  const [user, setUser] = useState('');
  const [email, setEmail] = useState('');
  const [createdAt, setCreatedAt] = useState('');
  const [image, setImage] = useState('');

  // 🔥 CARGAR DATOS
  useEffect(() => {
    const loadData = async () => {
      if (!uid) return;

      try {
        const docRef = doc(db, 'usuarios', uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data: any = docSnap.data();

          setName(data.name || '');
          setLastname(data.lastname || '');
          setUser(data.user || '');
          setEmail(data.email || '');
          setImage(data.image || '');

          if (data.createdAt) {
            const date = data.createdAt.toDate();
            setCreatedAt(date.toLocaleDateString());
          }
        }

      } catch (error) {
        console.log(error);
      }
    };

    loadData();
  }, []);

  // 🔥 ELEGIR FOTO
  const pickImage = async () => {
    try {

      if (Platform.OS !== 'web') {
        const permission =
          await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permission.granted) {
          alert('Debes dar permisos para acceder a fotos');
          return;
        }
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7
      });

      if (!result.canceled) {
        const uri = result.assets[0].uri;

        setImage(uri);

        await uploadImage(uri);
      }

    } catch (error) {
      console.log(error);
      alert('Error al seleccionar imagen');
    }
  };

  // 🔥 SUBIR FOTO
 const uploadImage = async (uri: string) => {
  try {

    if (!uid) return;

    const response = await fetch(uri);

    const blob = await response.blob();

    const storageRef = ref(
      storage,
      `profiles/${uid}`
    );

    await uploadBytes(storageRef, blob);

    const downloadURL =
      await getDownloadURL(storageRef);

    await updateDoc(
      doc(db, 'usuarios', uid),
      {
        image: downloadURL
      }
    );

    setImage(downloadURL);

    alert('Foto subida');

  } catch (error) {
    console.log('UPLOAD ERROR:', error);

    alert('Error subiendo imagen');
  }
};

  // 💾 GUARDAR
  const handleSave = async () => {
    Keyboard.dismiss();

    if (!uid) return;

    try {
      await updateDoc(doc(db, 'usuarios', uid), {
        name,
        lastname,
        user
      });

      alert('Perfil actualizado');

    } catch (error) {
      console.log(error);
      alert('Error al actualizar');
    }
  };

  // ❌ ELIMINAR
  const handleDelete = async () => {
    Alert.alert(
      'Eliminar cuenta',
      '¿Seguro que deseas eliminar tu cuenta?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },

        {
          text: 'Eliminar',
          style: 'destructive',

          onPress: async () => {
            try {
              if (!auth.currentUser || !uid) return;

              // 🔥 eliminar firestore
              await deleteDoc(doc(db, 'usuarios', uid));

              // 🔥 eliminar auth
              await deleteUser(auth.currentUser);

              alert('Cuenta eliminada');

              router.replace('/login');

            } catch (error: any) {
              console.log(error);

              if (
                error.code ===
                'auth/requires-recent-login'
              ) {
                alert(
                  'Debes volver a iniciar sesión antes de eliminar la cuenta'
                );
              } else {
                alert('Error al eliminar cuenta');
              }
            }
          }
        }
      ]
    );
  };

  const content = (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.container}>

        {/* 🔙 HEADER */}
        <View style={styles.header}>

          <TouchableOpacity
            onPress={() => router.replace('/(tabs)')}
            style={styles.backBtn}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color="white"
            />
          </TouchableOpacity>

          <Text style={styles.title}>
            Perfil
          </Text>

          <View style={{ width: 40 }} />

        </View>

        {/* 👤 FOTO */}
        <View style={styles.imageContainer}>

          <Image
            source={
              image
                ? { uri: image }
                : require('../../assets/logo.png')
            }
            style={styles.image}
          />

          <TouchableOpacity onPress={pickImage}>
            <Text style={styles.changePhoto}>
              Cambiar foto
            </Text>
          </TouchableOpacity>

        </View>

        {/* 🧾 CARD */}
        <View style={styles.card}>

          <Text style={styles.label}>
            Nombre
          </Text>

          <TextInput
            value={name}
            onChangeText={setName}
            placeholder="Nombre"
            placeholderTextColor="#888"
            style={styles.input}
          />

          <Text style={styles.label}>
            Apellido
          </Text>

          <TextInput
            value={lastname}
            onChangeText={setLastname}
            placeholder="Apellido"
            placeholderTextColor="#888"
            style={styles.input}
          />

          <Text style={styles.label}>
            Usuario
          </Text>

          <TextInput
            value={user}
            onChangeText={setUser}
            placeholder="Usuario"
            placeholderTextColor="#888"
            style={styles.input}
          />

          <Text style={styles.label}>
            Correo
          </Text>

          <View style={styles.emailBox}>
            <Text style={styles.emailText}>
              {email}
            </Text>
          </View>

          {/* BOTÓN */}
          <TouchableOpacity
            style={styles.btn}
            onPress={handleSave}
          >
            <Text style={styles.btnText}>
              Guardar cambios
            </Text>
          </TouchableOpacity>

        </View>

        {/* ❌ ELIMINAR */}
        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={handleDelete}
        >
          <Text style={styles.deleteText}>
            Eliminar cuenta
          </Text>
        </TouchableOpacity>

        {/* 📅 FECHA */}
        <Text style={styles.date}>
          Cuenta creada: {createdAt}
        </Text>

      </View>
    </ScrollView>
  );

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
    backgroundColor: '#050505',
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 30,
    paddingBottom: Platform.OS === 'web' ? 40 : 100
  },

  // 🔥 HEADER
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30
  },

  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1c1c1e',
    justifyContent: 'center',
    alignItems: 'center'
  },

  title: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    letterSpacing: 1
  },

  // 👤 FOTO
  imageContainer: {
    alignItems: 'center',
    marginBottom: 25
  },

  image: {
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 3,
    borderColor: '#d90000'
  },

  changePhoto: {
    color: '#ff2d2d',
    marginTop: 12,
    fontWeight: 'bold',
    fontSize: 16
  },

  // 🧾 CARD
  card: {
    backgroundColor: '#151518',
    borderRadius: 30,
    padding: 22
  },

  label: {
    color: '#9b9b9b',
    marginBottom: 8,
    marginTop: 12,
    fontSize: 15
  },

  input: {
    backgroundColor: '#2a2a30',
    color: 'white',
    padding: 17,
    borderRadius: 18,
    fontSize: 17
  },

  emailBox: {
    backgroundColor: '#2a2a30',
    padding: 17,
    borderRadius: 18
  },

  emailText: {
    color: '#9b9b9b',
    fontSize: 16
  },

  // 🔥 BOTÓN
  btn: {
    backgroundColor: '#e00000',
    padding: 18,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 28
  },

  btnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18
  },

  // ❌ DELETE
  deleteBtn: {
    backgroundColor: '#ff3131',
    padding: 18,
    borderRadius: 18,
    alignItems: 'center',
    marginTop: 25
  },

  deleteText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18
  },

  // 📅 FECHA
  date: {
    color: '#666',
    textAlign: 'center',
    marginTop: 25,
    marginBottom: 20,
    fontSize: 16
  }

});