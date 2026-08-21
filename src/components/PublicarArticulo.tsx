import { useState } from 'react';
import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function PublicarArticulo() {
  const [nombre, setNombre] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [categoria, setCategoria] = useState('');

  const manejarPublicacion = () => {
    if (!nombre || !descripcion || !categoria) {
      Alert.alert("Error", "Por favor llena todos los campos.");
      return;
    }
    // Aquí irá la conexión a la base de datos
    console.log("Nuevo artículo para trueque:", { nombre, descripcion, categoria });
    Alert.alert("¡Éxito!", "Tu artículo ha sido publicado para trueque.");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Publicar artículo para trueque</Text>
      
      <Text style={styles.label}>¿Qué artículo ofreces?</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Ej. 2 libras de frijoles" 
        value={nombre}
        onChangeText={setNombre}
      />

      <Text style={styles.label}>Descripción y estado</Text>
      <TextInput 
        style={[styles.input, styles.textArea]} 
        placeholder="Describe el estado..." 
        value={descripcion}
        onChangeText={setDescripcion}
        multiline
      />

      <Text style={styles.label}>Categoría</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Ej. Alimentos, Ropa, Herramientas..." 
        value={categoria}
        onChangeText={setCategoria}
      />

      <Button title="Publicar para trueque" onPress={manejarPublicacion} color="#4CAF50" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  }
});