
import { useState } from "react";
import {
  StyleSheet,
  TouchableOpacity,
  View,
  Text
} from "react-native";

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(1);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>
        Aplicación de pedidos
      </Text>

      <View style={styles.card}>
        <Text style={styles.nombreProducto}>
          Hamburguesa clásica
        </Text>

        <Text style={styles.precio}>
          Precio: $18.000 COP
        </Text>

        <View style={styles.controles}>
          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(Math.max(1, cantidad - 1))}
          >
            <Text style={styles.textoBoton}>-</Text>
          </TouchableOpacity>

          <Text style={styles.cantidadTexto}>
            {cantidad}
          </Text>

          <TouchableOpacity
            style={styles.boton}
            onPress={() => setCantidad(cantidad + 1)}
          >
            <Text style={styles.textoBoton}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    width: "100%",
    alignItems: "center",
    elevation: 3,
  },
  nombreProducto: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  precio: {
    fontSize: 16,
    color: "#666",
    marginBottom: 15,
  },
  controles: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },
  boton: {
    backgroundColor: "#2e7d32",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 5,
  },
  textoBoton: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  cantidadTexto: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
