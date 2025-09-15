import React from "react";
import { View, Text, Image, StyleSheet, ScrollView } from "react-native";

export default function App() {
  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Astrid Geovanna Maldonado Medina</Text>
        <Text style={styles.subtitle}>Certificado en Desarrollo y Diseño Web</Text>
        <Text style={styles.student}>Número de cuenta: C12355143</Text>

        <View style={styles.card}>
          <Text style={styles.heading}>Sobre mí</Text>
          <Text style={styles.text}>
            Soy diseñadora gráfica en el Instituto Hondureño de Turismo. Me gusta el branding, el diseño editorial y crear contenido sobre Honduras. También disfruto leer.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Experiencia con el Certificado</Text>
          <Text style={styles.text}>
            Aprendí HTML, CSS y JavaScript desde cero. También React y Node. Ahora puedo combinar el diseño con lo funcional. Este proyecto móvil es parte de lo aprendido.
          </Text>
        </View>

       <View style={styles.card}>
  <Text style={styles.heading}>Imágenes</Text>
  <View style={styles.gallery}>
    <View style={styles.figure}>
      <Image style={styles.image} source={require("./assets/icon.png")} />
      <Text style={styles.caption}>Ilustración</Text>
    </View>
    <View style={styles.figure}>
      <Image style={styles.image} source={require("./assets/favicon.png")} />
      <Text style={styles.caption}>Diseño gráfico</Text>
    </View>
  </View>
</View>


        <Text style={styles.footer}>Astrid Maldonado en UNITEC 2025</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#e5fbe7"
  },
  container: {
    alignItems: "center",
    justifyContent: "flex-start",
    padding: 20
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0a0c10",
    textAlign: "center"
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#2bb673",
    marginVertical: 4
  },
  student: {
    color: "#5b6a7b",
    marginBottom: 16
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    width: "90%",
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.1)"
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center"
  },
  text: {
    textAlign: "center",
    fontSize: 15,
    color: "#0a0c10"
  },
  gallery: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 12
  },
  figure: {
    alignItems: "center"
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginBottom: 6
  },
  caption: {
    fontSize: 13,
    color: "#5b6a7b"
  },
  footer: {
    marginTop: 20,
    fontSize: 13,
    color: "#5b6a7b"
  }
});
