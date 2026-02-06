import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
} from "react-native";
import { StatusBar } from "expo-status-bar";

export default function App() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Ícone */}
      <View style={styles.iconContainer}>
        <Text style={styles.icon}>🎓</Text>
      </View>

      {/* Título */}
      <Text style={styles.title}>Bem-vindo de volta</Text>
      <Text style={styles.subtitle}>Acesse sua conta do SENAI</Text>

      {/* Email */}
      <Text style={styles.label}>E-mail</Text>
      <TextInput
        style={styles.input}
        placeholder="seu@email.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      {/* Senha */}
      <Text style={styles.label}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="********"
        value={senha}
        onChangeText={setSenha}
        secureTextEntry
      />

      {/* Esqueci a senha */}
      <TouchableOpacity>
        <Text style={styles.forgot}>Esqueci minha senha</Text>
      </TouchableOpacity>

      {/* Botão */}
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Entrar →</Text>
      </TouchableOpacity>

      {/* Divider */}
      <Text style={styles.or}>Ou entre com</Text>

      {/* Login social (placeholders) */}
      <View style={styles.socialContainer}>
        <View style={styles.social} />
        <View style={styles.social} />
        <View style={styles.social} />
      </View>

      {/* Cadastro */}
      <Text style={styles.footer}>
        Não tem uma conta?{" "}
        <Text style={styles.register}>Cadastre-se</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  iconContainer: {
    alignSelf: "center",
    backgroundColor: "#EEE7FF",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },
  icon: {
    fontSize: 32,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    color: "#111",
  },
  subtitle: {
    textAlign: "center",
    color: "#666",
    marginBottom: 30,
  },
  label: {
    marginBottom: 6,
    color: "#333",
    fontWeight: "500",
  },
  input: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  forgot: {
    color: "#7A2CF3",
    textAlign: "right",
    marginBottom: 24,
  },
  button: {
    backgroundColor: "#7A2CF3",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginBottom: 24,
  },
  buttonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  or: {
    textAlign: "center",
    color: "#999",
    marginBottom: 16,
  },
  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginBottom: 24,
  },
  social: {
    width: 50,
    height: 50,
    backgroundColor: "#FFF",
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  footer: {
    textAlign: "center",
    color: "#666",
  },
  register: {
    color: "#7A2CF3",
    fontWeight: "bold",
  },
});
