import { Link, router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Image,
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
    // Revisamos si los campos están vacíos
    if (telefono.trim() === '' || password.trim() === '') {
      Alert.alert('Faltan datos', 'Por favor, ingresa tu número y contraseña para entrar.');
      return;
    }
    
    // Redirige al dashboard
    router.replace('/dashboard');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.innerContainer}
      >
        <View style={styles.header}>
          {/* IMAGEN DEL LOGO CON EL CHOCOYO */}
          <Image 
            source={require('../../assets/images/logo.png')} 
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.subtitle}>Intercambio digital para productoras</Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Número de WhatsApp o Teléfono</Text>
          <TextInput
            style={styles.input}
            placeholder="Ej. 8888 8888"
            placeholderTextColor="#888"
            value={telefono}
            onChangeText={setTelefono}
            keyboardType="phone-pad" 
            autoCapitalize="none"
          />

          <Text style={styles.label}>Contraseña o PIN</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#888"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          {/* Botón Entrar con validación */}
          <TouchableOpacity style={styles.primaryButton} onPress={manejarLogin}>
            <Text style={styles.primaryButtonText}>Entrar</Text>
          </TouchableOpacity>

          {/* Enlace directo: Botón de Registro */}
          <Link href="/registro" asChild>
            <TouchableOpacity style={styles.secondaryButton}>
              <Text style={styles.secondaryButtonText}>¿Nueva por aquí? Regístrate</Text>
            </TouchableOpacity>
          </Link>
        </View>

        <View style={styles.footer}>
          {/* Enlace directo: Modo Invitado */}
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
    backgroundColor: '#F9F6F0', // Crema Suave
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 30,
  },
  header: {
    alignItems: 'center',
    marginTop: 10,
  },
  logo: {
    width: 140,
    height: 140,
    marginBottom: 5,
  },
  subtitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 15,
    color: '#3A5A40', // Verde Olivo
    marginTop: 2,
    textAlign: 'center',
  },
  form: {
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  label: {
    fontFamily: 'Inter_700Bold',
    fontSize: 15,
    color: '#1A2421', // Carbón
    marginBottom: 8,
    marginTop: 14,
  },
  input: {
    fontFamily: 'Inter_400Regular',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#EAE6DF',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#1A2421',
  },
  primaryButton: {
    backgroundColor: '#3A5A40', // Verde Olivo
    borderRadius: 10,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  primaryButtonText: {
    fontFamily: 'Inter_700Bold',
    color: '#ffffff',
    fontSize: 18,
    letterSpacing: 0.5,
  },
  secondaryButton: {
    alignItems: 'center',
    marginTop: 18,
  },
  secondaryButtonText: {
    fontFamily: 'Inter_700Bold',
    color: '#D45D3D', // Terracota
    fontSize: 15,
  },
  footer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  guestButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: '#3A5A40',
    backgroundColor: '#FFFFFF',
  },
  guestButtonText: {
    fontFamily: 'Inter_700Bold',
    color: '#3A5A40',
    fontSize: 14,
  },
});