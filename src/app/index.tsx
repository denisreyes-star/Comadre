import { Link, router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

export default function LoginScreen() {
  const [telefono, setTelefono] = useState('');
  const [password, setPassword] = useState('');

  // Función para validar antes de entrar
  const manejarLogin = () => {
    // Revisamos si los campos están vacíos (el trim() quita espacios en blanco)
    if (telefono.trim() === '' || password.trim() === '') {
      Alert.alert('Faltan datos', 'Por favor, ingresa tu número y contraseña para entrar.');
      return;
    }
    
    // Aquí a futuro harías la validación real con tu base de datos
    // Si pasamos la validación de arriba, lo mandamos al dashboard
    router.replace('/dashboard');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.innerContainer}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Comadre</Text>
          <Text style={styles.subtitle}>Intercambio digital para productoras</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Número de WhatsApp o Teléfono</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. 8888 8888"
            placeholderTextColor="#9ca3af"
            value={telefono}
            onChangeText={setTelefono}
            keyboardType="phone-pad" 
            autoCapitalize="none"
          />

          <Text style={styles.label}>Contraseña o PIN</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#9ca3af"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {/* Botón Entrar con validación */}
          <TouchableOpacity style={styles.primaryButton} onPress={manejarLogin}>
            <Text style={styles.primaryButtonText}>Entrar</Text>
          </TouchableOpacity>

          {/* Enlace directo 3: Botón de Registro */}
          <Link href="/registro" asChild>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>¿Nueva por aquí? Regístrate</Text>
            </TouchableOpacity>
          </Link>
        </View>

        <View style={styles.footer}>
          {/* Enlace directo 2: Modo Invitado */}
          <Link href="/dashboard" asChild replace>
            <TouchableOpacity style={styles.guestButton}>
              <Text style={styles.guestButtonText}>Ver productos disponibles</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fbe7',
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#2e7d32',
  },
  subtitle: {
    fontSize: 16,
    color: '#558b2f',
    marginTop: 5,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  form: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#33691e',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#c5e1a5',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333',
  },
  primaryButton: {
    backgroundColor: '#2e7d32',
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    alignItems: 'center',
    marginTop: 20,
  },
  secondaryButtonText: {
    color: '#4caf50',
    fontSize: 15,
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  guestButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: '#7cb342',
    backgroundColor: '#f1f8e9',
  },
  guestButtonText: {
    color: '#558b2f',
    fontSize: 14,
    fontWeight: 'bold',
  },
});