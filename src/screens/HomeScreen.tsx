import { useFocusEffect } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import PieceModal from '../components/PieceModal';
import { deletePieza, getPiezas, Pieza } from '../storage/storage';

export default function HomeScreen() {
  const router = useRouter();
  const [piezas, setPiezas] = useState<Pieza[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [piezaSeleccionada, setPiezaSeleccionada] = useState<Pieza | null>(null);

  useFocusEffect(
    useCallback(() => {
      getPiezas().then(setPiezas);
    }, [])
  );

  const handleEliminar = (id: string) => {
    Alert.alert('Eliminar', '¿Seguro que deseas eliminar esta pieza?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Eliminar', style: 'destructive',
        onPress: async () => {
          const nuevas = await deletePieza(id);
          setPiezas(nuevas);
        },
      },
    ]);
  };

  const handleAbrirModal = (pieza: Pieza) => {
    setPiezaSeleccionada(pieza);
    setModalVisible(true);
  };

  const handleCerrarModal = () => {
    setModalVisible(false);
  };

  const handleDismissModal = () => {
    setPiezaSeleccionada(null);
  };

  const renderItem = ({ item }: { item: Pieza }) => (
    <TouchableOpacity style={styles.card} onPress={() => handleAbrirModal(item)}>
      <View style={styles.cardInfo}>
        <Text style={styles.cardTipo}>{item.tipo}</Text>
        <Text style={styles.cardFecha}>{item.fechaCambio}</Text>
      </View>
      <TouchableOpacity
        style={styles.btnEliminar}
        onPress={() => handleEliminar(item.id)}
      >
        <Text style={styles.btnEliminarText}>Eliminar</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Piezas</Text>

      <TouchableOpacity
        style={styles.btnAgregar}
        onPress={() => router.push('/(tabs)/add-piece')}
      >
        <Text style={styles.btnAgregarText}>+ Agregar Pieza</Text>
      </TouchableOpacity>

      {piezas.length === 0 ? (
        <Text style={styles.empty}>No hay piezas. Agregue una.</Text>
      ) : (
        <FlatList
          data={piezas}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}

      <PieceModal
        visible={modalVisible}
        pieza={piezaSeleccionada}
        onClose={handleCerrarModal}
        onDismiss={handleDismissModal}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1e3a5f', marginBottom: 16 },
  btnAgregar: {
    backgroundColor: '#2563eb', borderRadius: 8,
    padding: 14, alignItems: 'center', marginBottom: 20,
  },
  btnAgregarText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  empty: { textAlign: 'center', color: '#999', marginTop: 40, fontSize: 15 },
  card: {
    backgroundColor: '#fff', borderRadius: 10, padding: 16,
    marginBottom: 12, flexDirection: 'row',
    alignItems: 'center', justifyContent: 'space-between',
    shadowColor: '#000', shadowOpacity: 0.06,
    shadowRadius: 4, elevation: 2,
  },
  cardInfo: { flex: 1 },
  cardTipo: { fontSize: 16, fontWeight: '600', color: '#1e3a5f' },
  cardFecha: { fontSize: 13, color: '#666', marginTop: 4 },
  btnEliminar: {
    backgroundColor: '#fee2e2', borderRadius: 6,
    paddingHorizontal: 12, paddingVertical: 6,
  },
  btnEliminarText: { color: '#dc2626', fontWeight: '600', fontSize: 13 },
});
