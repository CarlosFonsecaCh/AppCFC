import { auth, db } from '@/firebaseConfig';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import {
    collection,
    doc,
    getDoc,
    getDocs
} from 'firebase/firestore';
import { useEffect, useState } from 'react';
import {
    Dimensions,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function Admin() {

  const [totalUsers, setTotalUsers] = useState(0);
  const [admins, setAdmins] = useState(0);
  const [normalUsers, setNormalUsers] = useState(0);

  const uid = auth.currentUser?.uid;

  // 🔥 VALIDAR ADMIN
  useEffect(() => {

    const validateAdmin = async () => {

      if (!uid) {
        router.replace('/login');
        return;
      }

      const userRef = doc(db, 'usuarios', uid);

      const userSnap = await getDoc(userRef);

      if (!userSnap.exists()) {
        router.replace('/login');
        return;
      }

      const data: any = userSnap.data();

      if (data.rol !== 1) {
        alert('No tienes permisos');
        router.back();
        return;
      }

      loadDashboard();
    };

    validateAdmin();

  }, []);

  // 🔥 CARGAR DASHBOARD
  const loadDashboard = async () => {

    const usersSnapshot = await getDocs(
      collection(db, 'usuarios')
    );

    let adminCount = 0;

    usersSnapshot.forEach((docu) => {

      const data = docu.data();

      if (data.rol === 1) {
        adminCount++;
      }

    });

    setTotalUsers(usersSnapshot.size);
    setAdmins(adminCount);
    setNormalUsers(
      usersSnapshot.size - adminCount
    );
  };

  return (
    <View style={styles.container}>

      {/* 🔥 HEADER */}
      <View style={styles.header}> 

        <Text style={styles.title}>
          Admin Panel
        </Text>
<TouchableOpacity
 onPress={async () => {
    await auth.signOut();
    router.replace('/login');
  }}
  >
  <Ionicons name="power" size={32} color="#d90000" />
</TouchableOpacity>
    
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        {/* 🔥 DASHBOARD */}
        <Text style={styles.section}>
          Dashboard
        </Text>
        <View style={styles.statsContainer}>

          {/* USERS */}
          <View style={styles.statCard}>

            <Ionicons
              name="people"
              size={35}
              color="#ff0000"
            />

            <Text style={styles.number}>
              {totalUsers}
            </Text>

            <Text style={styles.cardText}>
              Usuarios
            </Text>

          </View>

          {/* ADMINS */}
          <View style={styles.statCard}>

            <Ionicons
              name="shield-checkmark"
              size={35}
              color="#00ff4c"
            />

            <Text style={styles.number}>
              {admins}
            </Text>

            <Text style={styles.cardText}>
              Admins
            </Text>

          </View>

        </View>

        {/* 🔥 MENU */}
        <Text style={styles.section}>
          Administración
        </Text>

        {/* 👥 USUARIOS */}
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push('/users')}
        >

          <View style={styles.menuLeft}>

            <Ionicons
              name="people-outline"
              size={28}
              color="#1c8ab6"
            />

            <View style={{ marginLeft: 15 }}>
              <Text style={styles.menuTitle}>
                Usuarios
              </Text>

              <Text style={styles.menuSubtitle}>
                Ver y administrar usuarios
              </Text>
            </View>

          </View>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="white"
          />

        </TouchableOpacity>

        {/* 🏋️ RUTINAS */}
        <TouchableOpacity
          style={styles.menuCard}
          onPress={() => router.push('/routines')}
        >

          <View style={styles.menuLeft}>

            <Ionicons
              name="barbell-outline"
              size={28}
              color="#1c8ab6"
            />

            <View style={{ marginLeft: 15 }}>
              <Text style={styles.menuTitle}>
                Rutinas
              </Text>

              <Text style={styles.menuSubtitle}>
                Crear y editar rutinas
              </Text>
            </View>

          </View>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="white"
          />

        </TouchableOpacity>

        {/* 📊 REPORTES */}
        <TouchableOpacity
          style={styles.menuCard}
        >

          <View style={styles.menuLeft}>

            <Ionicons
              name="stats-chart-outline"
              size={28}
              color="#1c8ab6"
            />

            <View style={{ marginLeft: 15 }}>
              <Text style={styles.menuTitle}>
                Estadísticas
              </Text>

              <Text style={styles.menuSubtitle}>
                Ver reportes del sistema
              </Text>
            </View>

          </View>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="white"
          />

        </TouchableOpacity>

        {/* ⚙️ CONFIG */}
        <TouchableOpacity
          style={styles.menuCard}
        >

          <View style={styles.menuLeft}>

            <Ionicons
              name="settings-outline"
              size={28}
              color="#1c8ab6"
            />

            <View style={{ marginLeft: 15 }}>
              <Text style={styles.menuTitle}>
                Configuración
              </Text>

              <Text style={styles.menuSubtitle}>
                Ajustes del sistema
              </Text>
            </View>

          </View>

          <Ionicons
            name="chevron-forward"
            size={24}
            color="white"
          />

        </TouchableOpacity>

      </ScrollView>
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

  section: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    marginTop: 10
  },

  statsContainer: {
    flexDirection: width > 700
      ? 'row'
      : 'column',
    gap: 15
  },

  statCard: {
    flex: 1,
    backgroundColor: '#151515',
    padding: 25,
    borderRadius: 25,
    alignItems: 'center'
  },

  number: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
    marginTop: 10
  },

  cardText: {
    color: '#999',
    marginTop: 5
  },

  menuCard: {
    backgroundColor: '#151515',
    padding: 20,
    borderRadius: 20,
    marginBottom: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center'
  },

  menuTitle: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },

  menuSubtitle: {
    color: '#888',
    marginTop: 3
  }

});