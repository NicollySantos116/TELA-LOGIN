import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Pressable,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome } from '@expo/vector-icons';

export default function App() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mostrarSenha, setMostrarSenha] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Ionicons name="school" size={36} color="#7A1CF0" />
      </View>

      <Text style={styles.title}>Bem-vindo de volta</Text>
      <Text style={styles.subtitle}>Acesse sua conta do SENAI</Text>

      <Text style={styles.label}>E-mail</Text>
      <View style={styles.inputContainer}>
        <MaterialIcons name="email" size={20} color="#9CA3AF" />
        <TextInput
          style={styles.input}
          placeholder="seu@email.com"
          keyboardType="email-address"
          autoCapitalize="none"
          value={email}
          onChangeText={setEmail}
        />
      </View>

      <Text style={styles.label}>Senha</Text>
      <View style={styles.inputContainer}>
        <MaterialIcons name="lock" size={20} color="#9CA3AF" />
        <TextInput
          style={styles.input}
          placeholder="********"
          secureTextEntry={!mostrarSenha}
          value={senha}
          onChangeText={setSenha}
        />
        <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
          <Ionicons
            name={mostrarSenha ? 'eye-off' : 'eye'}
            size={20}
            color="#9CA3AF"
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity>
        <Text style={styles.forgot}>Esqueci minha senha</Text>
      </TouchableOpacity>

      <Pressable
        style={({ pressed }) => [
          styles.button,
          { opacity: pressed ? 0.8 : 1 },
        ]}
      >
        <Text style={styles.buttonText}>Entrar →</Text>
      </Pressable>

      <View style={styles.secaoEntreCom}>
        <Text style={styles.textoCinza}>Ou entre com</Text>
      </View>
      <View style={styles.secaoPlataformas}>

        <TouchableOpacity
          activeOpacity={0.7}
          style={[styles.socialButton, { backgroundColor: '#1877F2' }]}
        >
          <FontAwesome name="facebook" size={22} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          style={[styles.socialButton, { backgroundColor: '#E4405F' }]}
        >
          <FontAwesome name="instagram" size={22} color="#FFF" />
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          style={[styles.socialButton, { backgroundColor: '#000' }]}
        >
          <FontAwesome name="github" size={22} color="#FFF" />
        </TouchableOpacity>

      </View>

      {/* Footer */}
      <Text style={styles.footerText}>
        Não tem uma conta? <Text style={styles.link}>Cadastre-se</Text>
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7F7',
    padding: 24,
    justifyContent: 'center',
  },

  logoContainer: {
    width: 72,
    height: 72,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 24,
    elevation: 5,
  },

  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#111827',
  },

  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 32,
  },

  label: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 6,
    marginTop: 12,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 52,
    elevation: 2,
  },

  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
  },

  forgot: {
    color: '#7A1CF0',
    textAlign: 'right',
    marginTop: 10,
    marginBottom: 24,
    fontWeight: '500',
  },

  button: {
    backgroundColor: '#7A1CF0',
    height: 54,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  secaoEntreCom: {
    marginVertical: 15,
    alignItems: 'center',
  },

  textoCinza: {
    color: '#808080',
    fontWeight: '600',
  },

  secaoPlataformas: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 10,
    gap: 25,
  },

  socialButton: {
    width: 55,
    height: 55,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },

  footerText: {
    textAlign: 'center',
    marginTop: 32,
    color: '#6B7280',
  },

  link: {
    color: '#7A1CF0',
    fontWeight: 'bold',
  },
});
