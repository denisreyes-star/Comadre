import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function PublicarArticulo() {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoria, setCategoria] = useState('');

  const manejarPublicacion = () => {
    if (!nombre || !descripcion || !categoria) {
      Alert.alert("Error", "Por favor llena todos los campos.");
      return;
    }
    console.log("Nuevo artículo para trueque:", { nombre, descripcion, categoria });
    Alert.alert("¡Éxito!", "Tu artículo ha sido publicado para trueque.");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Publicar artículo</Text>
      
      <Text style={styles.label}>¿Qué artículo ofreces?</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Ej. 2 libras de frijoles" 
        placeholderTextColor="#888"
        value={nombre}
        onChangeText={setNombre}
      />

      <Text style={styles.label}>Descripción y estado</Text>
      <TextInput 
        style={[styles.input, styles.textArea]} 
        placeholder="Describe el estado..." 
        placeholderTextColor="#888"
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
      />

      <Text style={styles.label}>Categoría</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Ej. Alimentos, Ropa, Herramientas..." 
        placeholderTextColor="#888"
        value={categoria}
        onChangeText={setCategoria}
      />

      <TouchableOpacity style={styles.boton} onPress={manejarPublicacion}>
        <Text style={styles.textoBoton}>PUBLICAR PARA TRUEQUE</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: '#F9F6F0', // Crema Suave del dashboard
  },
  titulo: {
    fontSize: 24,
    fontFamily: 'Inter_900Black',
    marginBottom: 20,
    color: '#3A5A40', // Verde Olivo
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontFamily: 'Inter_700Bold',
    color: '#1A2421', // Carbón para lectura perfecta
  },
  input: {
    fontFamily: 'Inter_400Regular',
    borderWidth: 1,
    borderColor: '#EAE6DF',
    backgroundColor: '#FFFFFF',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    color: '#1A2421',
    fontSize: 15,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  boton: {
    backgroundColor: '#D45D3D', // Terracota para el llamado a la acción
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontFamily: 'Inter_700Bold',
    fontSize: 16,
    letterSpacing: 0.5,
  }
});