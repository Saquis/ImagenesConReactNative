// NOMBRE: Germán Del Rio
// FECHA: 30/10/2025


import React, { useState, useEffect } from "react";
import { Text, View, StyleSheet, Image } from "react-native";
import image1 from './assets/img1.jpg';
import image2 from './assets/img2.jpg';
import image3 from './assets/img3.jpg';
import image4 from './assets/img4.jpg';
import image5 from './assets/img5.jpg';

// https://reactnative.dev/docs/image
// https://reactnative.dev/docs/intro-react

const App = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [urlIndex, setUrlIndex] = useState(0);

  const localImages = [image1, image2, image3, image4, image5];
  
  const urlImages = [
    "https://picsum.photos/200/200?random=1",
    "https://picsum.photos/200/200?random=2",
    "https://picsum.photos/200/200?random=3",
    "https://picsum.photos/200/200?random=4",
    "https://picsum.photos/200/200?random=5"
  ];

  // https://reactnative.dev/docs/intro-react#hooks
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % 5);
      setUrlIndex((prev) => (prev + 1) % 5);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={{fontSize: 18, color: "#fff"}}>Imágenes desde URL</Text>
      <Image
        source={{ uri: urlImages[urlIndex] }}
        style={{height: 200, width: 200, borderRadius: 10, marginTop: 10, marginBottom: 40}}
      />

      <Text style={{fontSize: 18, color: "#fff"}}>Imágenes Locales</Text>
      <Image
        source={localImages[currentIndex]}
        style={{height: 200, width: 200, borderRadius: 10, marginTop: 10}}
      />
    </View>
  );
};

// https://reactnative.dev/docs/stylesheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#000000"
  }
});

export default App;