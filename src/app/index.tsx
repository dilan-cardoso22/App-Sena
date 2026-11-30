import { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { ThemedText } from "../components/themed-text";
import { ThemedView } from "../components/themed-view";

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(1);

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.titulo}>Aplicación de pedidos</ThemedText>

      <ThemedView style={styles.card}>
        <ThemedText style={styles.nombreProducto}>
          Hamburguesa clásica
        </ThemedText>

        <ThemedText style={styles.descripcion}>
          Hamburguesa con carne, queso y vegetales.
        </ThemedText>

        <ThemedText style={styles.precio}>Precio: $18.000 COP</ThemedText>

        <View style={styles.controles}>
          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(Math.max(1, cantidad - 1))}
          >
            <ThemedText style={styles.textoBoton}>-</ThemedText>
          </TouchableOpacity>

          <ThemedText style={styles.cantidadTexto}>{cantidad}</ThemedText>

          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(cantidad + 1)}
          >
            <ThemedText style={styles.textoBoton}>+</ThemedText>
          </TouchableOpacity>
        </View>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    padding: 20,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#cccccc",
    gap: 12,
  },
  nombreProducto: {
    fontSize: 20,
    fontWeight: "bold",
  },
  descripcion: {
    fontSize: 14,
    textAlign: "center",
    opacity: 0.7,
  },
  precio: {
    fontSize: 16,
    marginVertical: 5,
  },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  boton: {
    backgroundColor: "#2e7d32",
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 5,
  },
  textoBoton: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold",
  },
  cantidadTexto: {
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 10,
  },
});
