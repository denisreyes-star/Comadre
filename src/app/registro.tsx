import { router } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Registro() {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [ubicacion, setUbicacion] = useState('');
  const [pin, setPin] = useState('');

  const manejarRegistro = () => {
    // Aquí a futuro conectarías con tu base de datos.
    // Para el hackaton, simulamos la creación de cuenta y enviamos a la usuaria directo al mercado:
    router.replace('/dashboard');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* ENCABEZADO SUPERIOR */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>← Volver</Text>
          </TouchableOpacity>
        </View>

        {/* CONTENEDOR DEL FORMULARIO */}
        <View style={styles.formContainer}>
          <Text style={styles.title}>Comadre</Text>
          <Text style={styles.subtitle}>Crea tu cuenta para empezar a intercambiar</Text>

          <Text style={styles.label}>Nombre o cómo te conocen</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Ej. Doña María López" 
            value={nombre}
            onChangeText={setNombre}
          />

          <Text style={styles.label}>Número de WhatsApp o Teléfono</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Ej. 8888 8888" 
            keyboardType="phone-pad"
            value={telefono}
            onChangeText={setTelefono}
          />

          <Text style={styles.label}>Comunidad o Departamento</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Ej. Matagalpa" 
            value={ubicacion}
            onChangeText={setUbicacion}
          />

          <Text style={styles.label}>Crea una contraseña o PIN</Text>
          <TextInput 
            style={styles.input} 
            placeholder="••••••••" 
            secureTextEntry={true} // Oculta los caracteres por seguridad
            value={pin}
            onChangeText={setPin}
          />

          <TouchableOpacity style={styles.submitButton} onPress={manejarRegistro}>
            <Text style={styles.submitButtonText}>Registrarme y Entrar</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f6f0',
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 600, 
    alignSelf: 'center', 
  },
  header: {
    padding: 20,
    paddingTop: 30,
  },
  backButton: {
    alignSelf: 'flex-start',
    padding: 10,
    backgroundColor: '#e0e5d9',
    borderRadius: 8,
  },
  backText: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },
  formContainer: {
    paddingHorizontal: 30,
    paddingBottom: 40,
    justifyContent: 'center',
    flex: 1,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#2e7d32', // Verde principal
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#dcedc8',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    marginBottom: 20,
  },
  submitButton: {
    backgroundColor: '#2e7d32', // Mismo verde del botón Entrar
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18,
  }
});