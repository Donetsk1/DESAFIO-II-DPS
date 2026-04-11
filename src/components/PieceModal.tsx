import React from 'react';
import {
    Modal,
    Pressable, StyleSheet,
    Text, TouchableOpacity,
    View
} from 'react-native';
import { Pieza } from '../storage/storage';

interface PieceModalProps {
  visible: boolean;
  pieza: Pieza | null;
  onClose: () => void;
  onDismiss?: () => void;
}

export default function PieceModal({ visible, pieza, onClose, onDismiss }: PieceModalProps) {
  if (!pieza) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      onDismiss={onDismiss}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.modal} onPress={() => {}}>
          <Text style={styles.title}>Detalle de la pieza</Text>

          <View style={styles.row}>
            <Text style={styles.label}>Pieza:</Text>
            <Text style={styles.value}>{pieza.tipo}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Marca:</Text>
            <Text style={styles.value}>{pieza.marca}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>No. Serie:</Text>
            <Text style={styles.value}>{pieza.noSerie}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Precio:</Text>
            <Text style={styles.value}>${pieza.precio}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Fecha de Cambio:</Text>
            <Text style={styles.value}>{pieza.fechaCambio}</Text>
          </View>

          <TouchableOpacity style={styles.btn} onPress={onClose}>
            <Text style={styles.btnText}>Cerrar</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center', alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff', borderRadius: 10,
    padding: 24, width: '85%', gap: 10,
  },
  title: {
    fontSize: 18, fontWeight: 'bold',
    marginBottom: 10, textAlign: 'center',
  },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  label: { fontWeight: '600', color: '#555' },
  value: { color: '#222' },
  btn: {
    marginTop: 16, backgroundColor: '#2563eb',
    borderRadius: 8, padding: 12, alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: 'bold' },
});
