import DateTimePicker from '@react-native-community/datetimepicker';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert, Platform,
  ScrollView,
  StyleSheet,
  Text, TextInput,
  TouchableHighlight,
  TouchableOpacity,
  View
} from 'react-native';
import { addPieza } from '../storage/storage';

const TIPOS = ['Bujía', 'Filtro de aceite', 'Filtro de aire', 'Frenos',
               'Batería', 'Correa de distribución', 'Amortiguador', 'Otro'];

export default function AddPieceScreen() {
  const router = useRouter();
  const [tipo, setTipo] = useState(TIPOS[0]);
  const [marca, setMarca] = useState('');
  const [noSerie, setNoSerie] = useState('');
  const [precio, setPrecio] = useState('');
  const [fechaCambio, setFechaCambio] = useState<Date>(new Date());
  const [mostrarPicker, setMostrarPicker] = useState(false);

  const soloNumeros = (valor: string) => valor.replace(/\D/g, '');

  const handleGuardar = async () => {
    if (!tipo || !marca || !noSerie || !precio) {
      Alert.alert('Error', 'Por favor completa todos los campos.');
      return;
    }

    if (!/^\d+$/.test(noSerie) || !/^\d+$/.test(precio)) {
      Alert.alert('Error', 'Precio y No. Serie solo deben contener numeros.');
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
      <View style={styles.pickerWrapper}>
        <Picker
          selectedValue={tipo}
          onValueChange={(valor) => setTipo(valor)}
          style={styles.picker}
        >
          {TIPOS.map((t) => (
            <Picker.Item key={t} label={t} value={t} />
          ))}
        </Picker>
      </View>

      <Text style={styles.label}>Marca</Text>
      <TextInput style={styles.input} value={marca}
        onChangeText={setMarca} placeholder="Ej: Bosch" />

      <Text style={styles.label}>No. Serie</Text>
      <TextInput style={styles.input} value={noSerie}
        onChangeText={(texto) => setNoSerie(soloNumeros(texto))}
        placeholder="Ej: 013523"
        keyboardType="number-pad" />

      <Text style={styles.label}>Precio ($)</Text>
      <TextInput style={styles.input} value={precio}
        onChangeText={(texto) => setPrecio(soloNumeros(texto))}
        placeholder="Ej: 2500"
        keyboardType="number-pad" />

      <Text style={styles.label}>Fecha de Cambio</Text>
      <TouchableOpacity 
        style={styles.dateButton} 
        onPress={() => setMostrarPicker(true)}
      >
        <Text style={styles.dateButtonText}>
          {fechaCambio.toLocaleDateString('es-ES', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </Text>
      </TouchableOpacity>

      {mostrarPicker && (
        <DateTimePicker
          value={fechaCambio}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            if (Platform.OS === 'android') {
              setMostrarPicker(false);
            }
            if (selectedDate) {
              setFechaCambio(selectedDate);
            }
          }}
          maximumDate={new Date()}
        />
      )}

      <View style={styles.btnRow}>
        <TouchableHighlight
          style={styles.btnGuardar}
          underlayColor="#1d4ed8"
          onPress={handleGuardar}
        >
          <Text style={styles.btnText}>Guardar</Text>
        </TouchableHighlight>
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
    backgroundColor: '#fff', borderWidth: 2, borderColor: '#2563eb',
    borderRadius: 8, padding: 12, alignItems: 'center',
  },
  dateButtonText: {
    fontSize: 15, color: '#2563eb', fontWeight: '600',
  },
  pickerWrapper: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    overflow: 'hidden',
  },
  picker: {
    color: '#1e3a5f',
  },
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
