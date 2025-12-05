import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function Calculadora() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [resultado, setResultado] = useState(null);

  const somar = () => {
    const valor1 = parseFloat(num1);
    const valor2 = parseFloat(num2);

    if (!isNaN(valor1) && !isNaN(valor2)) {
      setResultado(valor1 + valor2);
    } else {
      setResultado("Digite números válidos!");
    }
  };

  const limpar = () => {
    setNum1("");
    setNum2("");
    setResultado(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Calculadora de Soma</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o primeiro número"
        keyboardType="numeric"
        value={num1}
        onChangeText={setNum1}
      />

      <TextInput
        style={styles.input}
        placeholder="Digite o segundo número"
        keyboardType="numeric"
        value={num2}
        onChangeText={setNum2}
      />

      <Button title="Somar" onPress={somar} />

      <View style={{ marginTop: 10 }}>
        <Button title="Limpar" onPress={limpar} />
      </View>

      <Text style={styles.resultado}>
        {resultado !== null ? `Resultado: ${resultado}` : ""}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20,
    fontWeight: "bold",
  },
  input: {
    width: "80%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },
  resultado: {
    fontSize: 20,
    marginTop: 20,
    fontWeight: "bold",
  },
});
