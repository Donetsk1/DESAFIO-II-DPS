import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, ScrollView, Alert, Modal
} from 'react-native';
import { useRouter } from 'expo-router';
import DatePicker from 'react-native-date-picker';
import { addPieza } from '../storage/storage';

const TIPOS = ['Bujía', 'Filtro de aceite', 'Filtro de aire', 'Frenos',
               'Batería', 'Correa de distribución', 'Amortiguador', 'Otro'];

export default function AddPieceScreen() {
  const router = useRouter();
  const [tipo, setTipo] = useState('');
  const [marca, setMarca] = useState('');
  const [noSerie, setNoSerie] = useState('');
  const [precio, setPrecio] = useState('');
  const [fechaCambio, setFechaCambio] = useState<Date>(new Date());
  const [mostrarCalendario, setMostrarCalendario] = useState(false);

  const handleGuardar = async () => {
    if (!tipo || !marca || !noSerie || !precio) {
      Alert.alert('Error', 'Por favor completa todos los campos.');
      return;
    }
    
    // Formatear la fecha como AAAA-MM-DD
    const fechaFormato = fechaCambio.toISOString().split('T')[0];
    
    await addPieza({ tipo, marca, noSerie, precio, fechaCambio: fechaFormato });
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

      <Text style={styles.label}>Fecha de Cambio</Text>
      <TouchableOpacity 
        style={styles.dateButton} 
        onPress={() => setMostrarCalendario(true)}
      >
        <Text style={styles.dateButtonText}>
          {fechaCambio.toLocaleDateString('es-ES', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </Text>
      </TouchableOpacity>

      <Modal
        transparent
        animationType="slide"
        visible={mostrarCalendario}
        onRequestClose={() => setMostrarCalendario(false)}
      >
        <View style={styles.calendarModal}>
          <View style={styles.calendarContainer}>
            <View style={styles.calendarHeader}>
              <Text style={styles.calendarTitle}>Selecciona una fecha</Text>
              <TouchableOpacity onPress={() => setMostrarCalendario(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>
            
            <DatePicker
              date={fechaCambio}
              onDateChange={setFechaCambio}
              mode="date"
              locale="es"
              textColor="#1e3a5f"
              maximumDate={new Date()}
            />

            <TouchableOpacity 
              style={styles.confirmButton}
              onPress={() => setMostrarCalendario(false)}
            >
              <Text style={styles.confirmButtonText}>Confirmar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
  dateButton: {
    backgroundColor: '#fff', borderWidth: 1, borderColor: '#ddd',
    borderRadius: 8, padding: 12, alignItems: 'center',
    borderColor: '#2563eb', borderWidth: 2,
  },
  dateButtonText: {
    fontSize: 15, color: '#2563eb', fontWeight: '600',
    textTransform: 'capitalize',
  },
  calendarModal: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  calendarContainer: {
    backgroundColor: '#fff', borderTopLeftRadius: 20,
    borderTopRightRadius: 20, paddingBottom: 20,
  },
  calendarHeader: {
    flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', padding: 20, borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  calendarTitle: {
    fontSize: 18, fontWeight: 'bold', color: '#1e3a5f',
  },
  closeButton: {
    fontSize: 24, color: '#555', fontWeight: 'bold',
  },
  confirmButton: {
    backgroundColor: '#2563eb', borderRadius: 8, padding: 14,
    alignItems: 'center', marginHorizontal: 20, marginTop: 20,
  },
  confirmButtonText: {
    color: '#fff', fontWeight: 'bold', fontSize: 15,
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
