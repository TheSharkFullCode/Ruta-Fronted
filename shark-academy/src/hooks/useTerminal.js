import { useState } from 'react';
import { cumpleMision, ejecutar } from '../utils/terminal.js';

/** Estado de la terminal de práctica: líneas, carpeta actual, misión en curso y lo que escribes */
export function useTerminal(demo) {
  const [lineas, setLineas] = useState([]);
  const [ruta, setRuta] = useState(demo.rutaInicial);
  const [mision, setMision] = useState(0);
  const [entrada, setEntrada] = useState('');

  const enviar = () => {
    const resultado = ejecutar(demo, entrada, ruta);
    const nuevas = [{ tipo: 'comando', texto: entrada, ruta }];
    if (resultado.salida) nuevas.push({ tipo: resultado.error ? 'error' : 'salida', texto: resultado.salida });
    if (!resultado.error && cumpleMision(demo.misiones[mision], entrada)) setMision((m) => m + 1);
    setLineas((l) => (resultado.limpiar ? [] : [...l, ...nuevas]));
    setRuta(resultado.ruta);
    setEntrada('');
  };

  const reiniciar = () => {
    setLineas([]);
    setRuta(demo.rutaInicial);
    setMision(0);
  };

  return { lineas, ruta, mision, entrada, setEntrada, enviar, reiniciar, terminada: mision >= demo.misiones.length };
}
