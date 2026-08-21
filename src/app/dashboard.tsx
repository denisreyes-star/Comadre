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
          onPress={() => router.push('/publicar')}
        >
          <Text style={styles.fabText}>+ Publicar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F9F6F0', // Crema Suave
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
    backgroundColor: '#3A5A40', // Verde Olivo
    padding: 15,
    paddingTop: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2D4632',
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 22,
    fontFamily: 'Inter_700Bold',
  },
  logoutButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)', 
    borderRadius: 8,
  },
  logoutText: {
    color: '#FFFFFF',
    fontFamily: 'Inter_700Bold',
  },
  listContainer: {
    padding: 15,
    paddingBottom: 100, 
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
    marginBottom: 15,
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 5,
    elevation: 3, 
    borderWidth: 1,
    borderColor: '#EAE6DF',
  },
  productTitle: {
    fontSize: 20,
    fontFamily: 'Inter_900Black',
    color: '#1A2421', // Carbón
    marginBottom: 8,
  },
  productInfo: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#555555',
    marginBottom: 12,
  },
  offerContainer: {
    backgroundColor: '#FFF4E6', // Naranja tostado muy claro
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#D45D3D', // Acento Terracota
  },
  offerText: {
    color: '#D45D3D', // Terracota
    fontFamily: 'Inter_700Bold',
    fontSize: 14,
  },
  contactButton: {
    backgroundColor: '#3A5A40', // Verde Olivo para el botón de contacto
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  contactButtonText: {
    color: '#FFFFFF', 
    fontFamily: 'Inter_700Bold',
    fontSize: 15,
    letterSpacing: 0.5,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: '#D45D3D', // Terracota para el botón de publicar
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 30,
    elevation: 6, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  fabText: {
    color: '#FFFFFF', 
    fontFamily: 'Inter_900Black',
    fontSize: 16,
  }
});