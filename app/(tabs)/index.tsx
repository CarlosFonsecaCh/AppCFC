import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { signOut } from 'firebase/auth';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { auth } from '../../firebaseConfig';
export default function Home() {

  const handleLogout = async () => {
    await signOut(auth);
    router.replace('/login');
  };

  return (
    <View style={styles.container}>

      {/* 🔴 HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>CFC</Text>

<TouchableOpacity
  onPress={() => router.push('/profile')}
  style={styles.profileBtn}
>
  <Ionicons name="person-circle-outline" size={32} color="#d90000" />
</TouchableOpacity>
<TouchableOpacity
 onPress={async () => {
    await auth.signOut();
    router.replace('/login');
  }}
  >
  <Ionicons name="power" size={32} color="#d90000" />
</TouchableOpacity>
      </View>

      {/* 📊 CARD PRINCIPAL */}
      <View style={styles.mainCard}>
        <Text style={styles.mainTitle}>Tu progreso</Text>
        <Text style={styles.mainNumber}>+35%</Text>
        <Text style={styles.mainSub}>Esta semana</Text>
      </View>

      {/* 🧾 CARDS */}
      <View style={styles.grid}>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Rutinas</Text>
          <Text style={styles.cardValue}>3 activas</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Calorías</Text>
          <Text style={styles.cardValue}>1200 kcal</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Peso</Text>
          <Text style={styles.cardValue}>70 kg</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Tiempo</Text>
          <Text style={styles.cardValue}>45 min</Text>
        </View>

      </View>

    
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f0f0f',
    padding: 20,
    paddingTop: 60
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20
  },
  title: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold'
  },
  profile: {
    color: '#d90000',
    fontSize: 16
  },
  mainCard: {
    backgroundColor: '#d90000',
    padding: 25,
    borderRadius: 25,
    marginBottom: 20
  },
  mainTitle: {
    color: 'white'
  },
  mainNumber: {
    color: 'white',
    fontSize: 28,
    fontWeight: 'bold'
  },
  mainSub: {
    color: '#ffd6d6'
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between'
  },
  card: {
    backgroundColor: '#1c1c1e',
    width: '48%',
    padding: 20,
    borderRadius: 20,
    marginBottom: 15
  },
  cardTitle: {
    color: '#aaa'
  },
  cardValue: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 5
  },
  logout: {
    marginTop: 20,
    backgroundColor: '#ff3b30',
    padding: 15,
    borderRadius: 15,
    alignItems: 'center'
  },
  profileBtn: {
  backgroundColor: '#1c1c1e',
  padding: 5,
  borderRadius: 50
}

});
