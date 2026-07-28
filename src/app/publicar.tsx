import { router } from 'expo-router';
import { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Publicar() {
  // Estados para guardar lo que la usuaria escribe
  const [producto, setProducto] = useState('');
  const [oferta, setOferta] = useState('');

  const manejarPublicacion = () => {
    // Aquí en el futuro se conectaría con la base de datos (Firebase, Supabase, etc.)
    alert(`¡Listo! "${producto}" se publicaría en el mercado.`);
    
    // Regresamos automáticamente a la pantalla del mercado
    router.back(); 
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* ENCABEZADO CON BOTÓN DE REGRESO */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Nueva Publicación</Text>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => router.back()} // Nos devuelve a la pantalla anterior
          >
            <Text style={styles.backText}>Cancelar</Text>
          </TouchableOpacity>
        </View>

        {/* FORMULARIO */}
        <View style={styles.formContainer}>
          <Text style={styles.instructionText}>
            Llena los datos para ofrecer tus productos a la comunidad.
          </Text>

          <Text style={styles.label}>¿Qué vas a ofrecer?</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Ej. Frijoles, Maíz, Huevos..." 
            value={producto}
            onChangeText={setProducto}
          />

          <Text style={styles.label}>¿Qué buscas a cambio? (Trueque o Venta)</Text>
          <TextInput 
            style={styles.input} 
            placeholder="Ej. Busco azúcar, aceite, o gallinas..." 
            value={oferta}
            onChangeText={setOferta}
            multiline // Permite escribir varias líneas
            numberOfLines={3}
          />

          <TouchableOpacity 
            style={styles.submitButton} 
            onPress={manejarPublicacion}
          >
            <Text style={styles.submitButtonText}>Publicar en el Mercado</Text>
          </TouchableOpacity>
        </View>

      </View>
    </SafeAreaView>
  );
}

// ESTILOS (Manteniendo la coherencia visual)
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4f6f0',
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 800, 
    alignSelf: 'center', 
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2e7d32', 
    padding: 15,
  },
  headerTitle: {
    color: 'white',
    fontSize: 22,
    fontWeight: 'bold',
  },
  backButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 8,
  },
  backText: {
    color: 'white',
    fontWeight: 'bold',
  },
  formContainer: {
    padding: 20,
    backgroundColor: 'white',
    margin: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  instructionText: {
    fontSize: 16,
    color: '#555',
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#f9f9f9',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    textAlignVertical: 'top', // Para que el texto multilínea empiece arriba
  },
  submitButton: {
    backgroundColor: '#e65100', // El mismo naranja de tu botón flotante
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