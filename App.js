import React from "react";
import { View, StyleSheet } from "react-native";
import Calculadora from "./componentes/Calculadora";

export default function App() {
  return (
    <View style={styles.container}>
      <Calculadora />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
