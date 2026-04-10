import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Pieza {
  id: string;
  tipo: string;
  marca: string;
  noSerie: string;
  precio: string;
  fechaCambio: string;
}

const KEY = 'piezas';

export const getPiezas = async (): Promise<Pieza[]> => {
  const data = await AsyncStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const savePiezas = async (piezas: Pieza[]): Promise<void> => {
  await AsyncStorage.setItem(KEY, JSON.stringify(piezas));
};

export const addPieza = async (pieza: Omit<Pieza, 'id'>): Promise<Pieza[]> => {
  const piezas = await getPiezas();
  const nueva = { ...pieza, id: Date.now().toString() };
  const actualizadas = [...piezas, nueva].sort(
    (a, b) => new Date(b.fechaCambio).getTime() - new Date(a.fechaCambio).getTime()
  );
  await savePiezas(actualizadas);
  return actualizadas;
};

export const deletePieza = async (id: string): Promise<Pieza[]> => {
  const piezas = await getPiezas();
  const filtradas = piezas.filter((p) => p.id !== id);
  await savePiezas(filtradas);
  return filtradas;
};
