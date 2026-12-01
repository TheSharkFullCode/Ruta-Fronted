import { useState } from 'react';
import Pantalla from '../../components/ui/Pantalla.jsx';
import Pestanas from '../../components/ui/Pestanas.jsx';
import { useBloqueActivo } from '../../hooks/useBloqueActivo.js';
import { useLecciones } from '../../hooks/useCurso.js';
import BarrasEjercicios from './BarrasEjercicios.jsx';
import LeccionEjercicios from './LeccionEjercicios.jsx';
import styles from './Ejercicios.module.css';

const FILTROS = [
  { id: 'todos', texto: 'Todos' },
  { id: 'pendientes', texto: 'Pendientes' },
  { id: 'hechos', texto: 'Hechos' },
];

/** Todos los ejercicios juntos, con su guía paso a paso y tu progreso */
export default function EjerciciosPage() {
  const { bloque, disponibles, lecciones, elegir } = useBloqueActivo();
  const [filtro, setFiltro] = useState('todos');
  return (
    <Pantalla antetitulo="Solo ejercicios" titulo="Aprender es" destacado="practicar" entradilla="Cada ejercicio trae su guía de tareas paso a paso, una pista y la solución. Márcalo como hecho y tu barra sube.">
      <div className={styles.controles}>
        <Pestanas opciones={disponibles.map((b) => ({ id: b.id, texto: b.titulo }))} activa={bloque.id} alCambiar={elegir} etiqueta="Bloques" />
        <Pestanas opciones={FILTROS} activa={filtro} alCambiar={setFiltro} etiqueta="Filtrar ejercicios" />
      </div>
      <div className={styles.contenido} data-color={bloque.color}>
        <BarrasEjercicios bloque={bloque} lecciones={lecciones} todas={useLecciones()} />
        {lecciones.map((l) => (
          <LeccionEjercicios key={l.id} leccion={l} filtro={filtro} />
        ))}
      </div>
    </Pantalla>
  );
}
