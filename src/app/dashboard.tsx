import { router } from 'expo-router';
import { FlatList, Linking, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Datos de prueba basados en tu mercado
const PRODUCTOS = [
  {
    id: '1',
    nombre: 'Frijoles Rojos (Seda)',
    productora: 'Doña María López',
    ubicacion: 'Matagalpa',
    oferta: 'Busco maíz o azúcar',
    telefono: '50588888888' 
  },
  {
    id: '2',
    nombre: 'Maíz Blanco Nuevo',
    productora: 'Rosa Elena',
    ubicacion: 'Jinotega',
    oferta: 'Acepto trueque por aves',
    telefono: '50588888888'
  },
  {
    id: '3',
    nombre: 'Huevos de Patio',
    productora: 'Carmen Silva',
    ubicacion: 'Estelí',
    oferta: 'Venta o cambio por concentrado',
    telefono: '50588888888'
  }
];

export default function Dashboard() {

  // Función para abrir WhatsApp
  const contactarPorWhatsApp = (numero: string, producto: string) => {
    const mensaje = `¡Hola, comadre! Vi tu publicación de "${producto}" en la app y me interesa hacer un trueque.`;
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
    
    Linking.openURL(url).catch(() => {
      alert("Parece que hubo un error al intentar abrir WhatsApp.");
    });
  };

  // Diseño individual de cada tarjeta de producto
  const renderProducto = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Text style={styles.productTitle}>{item.nombre}</Text>
      
      <Text style={styles.productInfo}>
        👩🏽‍🌾 {item.productora} - 📍 {item.ubicacion}
      </Text>
      
      <View style={styles.offerContainer}>
        <Text style={styles.offerText}>🔄 {item.oferta}</Text>
      </View>

      <TouchableOpacity 
        style={styles.contactButton}
        onPress={() => contactarPorWhatsApp(item.telefono, item.nombre)}
      >
        <Text style={styles.contactButtonText}>Contactar para Trueque</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        
        {/* ENCABEZADO */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Mercado Comadre</Text>
          <TouchableOpacity 
            style={styles.logoutButton} 
            onPress={() => router.replace('/')}
          >
            <Text style={styles.logoutText}>Salir</Text>
          </TouchableOpacity>
        </View>

        {/* LISTA DE PRODUCTOS */}
        <FlatList 
          data={PRODUCTOS}
          keyExtractor={(item) => item.id}
          renderItem={renderProducto}
          contentContainerStyle={styles.listContainer}
        />

        {/* BOTÓN FLOTANTE */}
        <TouchableOpacity 
          style={styles.fab}
          onPress={() => router.push('/publicar')} // Esta línea hace la magia de enrutamiento
        >
          <Text style={styles.fabText}>+ Publicar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ESTILOS DE LA APLICACIÓN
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
  logoutButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 8,
  },
  logoutText: {
    color: 'white',
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 15,
    paddingBottom: 100, // Espacio para que el botón flotante no tape el último elemento
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  productTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  productInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  offerContainer: {
    backgroundColor: '#e8f5e9',
    padding: 10,
    borderRadius: 5,
    marginBottom: 15,
  },
  offerText: {
    color: '#2e7d32',
    fontWeight: 'bold',
  },
  contactButton: {
    backgroundColor: '#7cb342',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#e65100',
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 30,
    elevation: 5, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
  },
  fabText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  }
});