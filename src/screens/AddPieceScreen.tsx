import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Alert
} from 'react-native';
import { useRouter } from 'expo-router';
import { addPieza } from '../storage/storage';

const TIPOS = ['Bujía', 'Filtro de aceite', 'Filtro de aire', 'Frenos',
               'Batería', 'Correa de distribución', 'Amortiguador', 'Otro'];

export default function AddPieceScreen() {
  const router = useRouter();
  const [tipo, setTipo] = useState('');
  const [marca, setMarca] = useState('');
  const [noSerie, setNoSerie] = useState('');
  const [precio, setPrecio] = useState('');
  const [fechaCambio, setFechaCambio] = useState('');

  const handleGuardar = async () => {
    if (!tipo || !marca || !noSerie || !precio || !fechaCambio) {
      Alert.alert('Error', 'Por favor completa todos los campos.');
      return;
    }
    const fechaRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!fechaRegex.test(fechaCambio)) {
      Alert.alert('Error', 'La fecha debe tener el formato AAAA-MM-DD');
      return;
    }
    await addPieza({ tipo, marca, noSerie, precio, fechaCambio });
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Registro de piezas</Text>

      <Text style={styles.label}>Tipo de Pieza</Text>
      <View style={styles.tiposContainer}>
        {TIPOS.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.tipoBadge, tipo === t && styles.tipoBadgeActive]}
            onPress={() => setTipo(t)}
          >
            <Text style={[styles.tipoText, tipo === t && styles.tipoTextActive]}>
              {t}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Marca</Text>
      <TextInput style={styles.input} value={marca}
        onChangeText={setMarca} placeholder="Ej: Bosch" />

      <Text style={styles.label}>No. Serie</Text>
      <TextInput style={styles.input} value={noSerie}
        onChangeText={setNoSerie} placeholder="Ej: S013523" />

      <Text style={styles.label}>Precio ($)</Text>
      <TextInput style={styles.input} value={precio}
        onChangeText={setPrecio} placeholder="Ej: 25.00"
        keyboardType="decimal-pad" />

      <Text style={styles.label}>Fecha de Cambio (AAAA-MM-DD)</Text>
      <TextInput style={styles.input} value={fechaCambio}
        onChangeText={setFechaCambio} placeholder="Ej: 2026-04-11" />

      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.btnGuardar} onPress={handleGuardar}>
          <Text style={styles.btnText}>Guardar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.btnCancelar} onPress={() => router.back()}>
          <Text style={styles.btnTextCancelar}>Cancelar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#f8fafc' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, color: '#1e3a5f' },
  label: { fontSize: 14, fontWeight: '600', color: '#555', marginBottom: 6, marginTop: 14 },
  input: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd',
    borderRadius: 8, padding: 12, fontSize: 15,
  },
  tiposContainer: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tipoBadge: {
    borderWidth: 1, borderColor: '#2563eb', borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 6,
  },
  tipoBadgeActive: { backgroundColor: '#2563eb' },
  tipoText: { color: '#2563eb', fontSize: 13 },
  tipoTextActive: { color: '#fff' },
  btnRow: { flexDirection: 'row', gap: 12, marginTop: 30 },
  btnGuardar: {
    flex: 1, backgroundColor: '#2563eb',
    borderRadius: 8, padding: 14, alignItems: 'center',
  },
  btnCancelar: {
    flex: 1, borderWidth: 1, borderColor: '#2563eb',
    borderRadius: 8, padding: 14, alignItems: 'center',
  },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 15 },
  btnTextCancelar: { color: '#2563eb', fontWeight: 'bold', fontSize: 15 },
});
