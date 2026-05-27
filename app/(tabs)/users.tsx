import { db } from '@/firebaseConfig';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import {
    collection,
    deleteDoc,
    doc,
    getDocs,
    updateDoc
} from 'firebase/firestore';

import { useEffect, useState } from 'react';

import {
    Alert,
    Dimensions,
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function Users() {

  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [search, setSearch] = useState('');

  // 🔥 CARGAR USUARIOS
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {

    const querySnapshot = await getDocs(
      collection(db, 'usuarios')
    );

    let list: any[] = [];

    querySnapshot.forEach((docu) => {

      list.push({
        id: docu.id,
        ...docu.data()
      });

    });

    setUsers(list);
    setFilteredUsers(list);
  };

  // 🔍 BUSCADOR
  const handleSearch = (text: string) => {

    setSearch(text);

    const filtered = users.filter((item) =>

      item.name?.toLowerCase().includes(
        text.toLowerCase()
      ) ||

      item.email?.toLowerCase().includes(
        text.toLowerCase()
      )
    );

    setFilteredUsers(filtered);
  };

  // 🔥 CAMBIAR ROL
  const toggleRole = async (
    id: string,
    currentRole: number
  ) => {

    const newRole =
      currentRole === 1 ? 0 : 1;

    await updateDoc(
      doc(db, 'usuarios', id),
      {
        rol: newRole
      }
    );

    loadUsers();
  };

  // 🔥 ACTIVAR / SUSPENDER
  const toggleActive = async (
    id: string,
    active: boolean
  ) => {

    await updateDoc(
      doc(db, 'usuarios', id),
      {
        active: !active
      }
    );

    loadUsers();
  };

  // ❌ ELIMINAR
  const deleteUserFirestore = async (
    id: string
  ) => {

    Alert.alert(
      'Eliminar usuario',
      '¿Seguro que deseas eliminarlo?',
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Eliminar',
          style: 'destructive',

          onPress: async () => {

            await deleteDoc(
              doc(db, 'usuarios', id)
            );

            loadUsers();
          }
        }
      ]
    );
  };

  return (
    <View style={styles.container}>

      {/* 🔥 HEADER */}
      <View style={styles.header}>

        <TouchableOpacity
          onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            size={28}
            color="white"
          />
        </TouchableOpacity>

        <Text style={styles.title}>
          Usuarios
        </Text>

        <TouchableOpacity
          onPress={() => router.push('/admin')}
        >
          <Ionicons
            name="home"
            size={28}
            color="#d90000"
          />
        </TouchableOpacity>

      </View>

      {/* 🔍 SEARCH */}
      <View style={styles.searchBox}>

        <Ionicons
          name="search"
          size={20}
          color="#888"
        />

        <TextInput
          placeholder="Buscar usuario..."
          placeholderTextColor="#888"
          value={search}
          onChangeText={handleSearch}
          style={styles.searchInput}
        />

      </View>

      {/* 👥 LISTA */}
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 50
        }}
        renderItem={({ item }) => (

          <View style={styles.card}>

            {/* ❌ ELIMINAR */}
            <TouchableOpacity
              style={styles.deleteTopBtn}
              onPress={() =>
                deleteUserFirestore(item.id)
              }
            >
              <Ionicons
                name="trash"
                size={18}
                color="white"
              />
            </TouchableOpacity>

            {/* 👤 INFO */}
            <View style={styles.userInfo}>

              <View style={styles.avatar}>

                <Ionicons
                  name="person"
                  size={30}
                  color="white"
                />

              </View>

              <View style={{ flex: 1 }}>

                <Text style={styles.name}>
                  {item.name} {item.lastname}
                </Text>

                <Text style={styles.email}>
                  {item.email}
                </Text>

                {/* 🔥 ADMIN */}
                {item.rol === 1 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>
                      ADMIN
                    </Text>
                  </View>
                )}

                {/* 🔥 ESTADO */}
                <Text
                  style={{
                    color: item.active
                      ? '#aaa'
                      : '#d90000',
                    marginTop: 8
                  }}
                >
                  {item.active
                    ? 'Activo'
                    : 'Suspendido'}
                </Text>

              </View>

            </View>

            {/* 🔥 BOTONES */}
            <View style={styles.actions}>

              {/* ADMIN */}
              <TouchableOpacity
                style={styles.roleBtn}
                onPress={() =>
                  toggleRole(
                    item.id,
                    item.rol
                  )
                }
              >

                <Ionicons
                  name="shield-checkmark"
                  size={18}
                  color="white"
                />

                <Text style={styles.btnText}>
                  {item.rol === 1
                    ? 'Quitar Admin'
                    : 'Hacer Admin'}
                </Text>

              </TouchableOpacity>

              {/* ACTIVO */}
              <TouchableOpacity
                style={styles.activeBtn}
                onPress={() =>
                  toggleActive(
                    item.id,
                    item.active
                  )
                }
              >

                <Ionicons
                  name={
                    item.active
                      ? 'ban'
                      : 'checkmark-circle'
                  }
                  size={18}
                  color="white"
                />

                <Text style={styles.btnText}>
                  {item.active
                    ? 'Suspender'
                    : 'Activar'}
                </Text>

              </TouchableOpacity>

            </View>

          </View>

        )}
      />

    </View>
  );
}

const width = Dimensions.get('window').width;

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#050505',
    paddingTop: 50,
    paddingHorizontal: 20
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20
  },

  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold'
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#151515',
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 20,
    height: 55
  },

  searchInput: {
    flex: 1,
    color: 'white',
    marginLeft: 10
  },

  card: {
    backgroundColor: '#151515',
    borderRadius: 25,
    padding: 20,
    marginBottom: 15,
    position: 'relative'
  },

  deleteTopBtn: {
    position: 'absolute',
    top: 15,
    right: 15,
    backgroundColor: '#d90000',
    width: 35,
    height: 35,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10
  },

  userInfo: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  avatar: {
    width: 65,
    height: 65,
    borderRadius: 35,
    backgroundColor: '#1f1f1f',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },

  name: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },

  email: {
    color: '#888',
    marginTop: 5
  },

  badge: {
    borderWidth: 1,
    borderColor: '#d90000',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
    marginTop: 10
  },

  badgeText: {
    color: '#d90000',
    fontSize: 12,
    fontWeight: 'bold'
  },

  actions: {
    flexDirection:
      width > 600 ? 'row' : 'column',
    marginTop: 20,
    gap: 10
  },

  roleBtn: {
    flex: 1,
    backgroundColor: '#1f1f1f',
    borderWidth: 1,
    borderColor: '#d90000',
    borderRadius: 14,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8
  },

  activeBtn: {
    flex: 1,
    backgroundColor: '#0a0a0a',
    borderRadius: 14,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8
  },

  btnText: {
    color: 'white',
    fontWeight: 'bold'
  }

});