import { StyleSheet, View, Text, ImageBackground, Image } from "react-native";
import React from 'react';
import Image1 from '../../../assets/images/2.jpeg';
import Image2 from '../../../assets/images/3.jpeg';

const Home = ({ route }) => {
  // ✅ نأخذ البيانات من الـ route
  const { userData } = route.params;

  return (
    <ImageBackground source={Image1} style={styles.images}>
      <View style={styles.container}>
        <Text style={styles.title}>⚔️ مرحبا {userData.username} لنبدأ المغامرة! ⚔️</Text>

        <View style={styles.card}>
          <Image source={Image2} style={styles.images1} />
          <View>
            <Text style={styles.title}>👋 Welcome, {userData.username}</Text>
          </View>

          <View style={styles.infoCon}>
            <Text style={styles.info}> Nickname: <Text style={styles.infoText}>{userData.lastName}</Text></Text>
            <Text style={styles.info}> Level: <Text style={styles.infoText}>{userData.id}</Text></Text>
            <Text style={styles.info}> Email : <Text style={styles.infoText}>{userData.email}</Text></Text>
            <Text style={styles.info}> gender : <Text style={styles.infoText} >{userData.gender}</Text></Text>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};

export default Home;

const styles = StyleSheet.create({
  images: {
    flex: 1,

  },
  images1: {
    width: 150,    // العرض
    height: 150,   // الارتفاع
    resizeMode: 'contain',
    borderRadius: 75,
    marginTop: 20,
  },
  container: {
    flex: 1,
    backgroundColor: '#22222259',
    alignItems: 'center',
    padding: 20,

  },
  title: {
    color: '#fff',
    fontSize: 22,
    marginBottom: 30,
    fontWeight: 'bold',
    marginTop: 40

  },
  card: {
    backgroundColor: '#99999969',
    borderRadius: 15,
    height: "60%",
    width: '100%',
    alignItems: 'center',


  },
  infoCon: {
    backgroundColor: "#88888869",
    height: "45%",
    borderRadius: 20,
    width: "85%"


  },
  info: {
    color: '#eee',
    fontSize: 16,
    marginVertical: 10,
    marginLeft: 5,
    fontWeight: '600',


  },
  infoText: {
    fontWeight: 'bold',
    color: "#ccc",
    shadowColor: '#000',       
    shadowOffset: { width: 4, height: 4 },
  },
});
