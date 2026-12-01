import Pieza from '../../components/ui/Pieza.jsx';
import styles from './Inicio.module.css';

const PASOS = [
  { pieza: 'libro', color: 'azul', titulo: 'Teoría', texto: 'Un concepto cada vez, explicado fácil y con su código.' },
  { pieza: 'bombilla', color: 'naranja', titulo: 'Ejemplo', texto: 'Un caso resuelto y qué hace cada línea.' },
  { pieza: 'terminal', color: 'violeta', titulo: 'Demo en vivo', texto: 'Escribes de verdad: terminal o editor con el resultado al momento.' },
  { pieza: 'lapiz', color: 'menta', titulo: 'Práctica', texto: 'Ejercicios parecidos al ejemplo y un reto, con guía paso a paso.' },
];

/** Cómo se estudia cada lección, en 4 pasos */
export default function ComoFunciona() {
  return (
    <section aria-labelledby="como-funciona">
      <h2 id="como-funciona" className={styles.seccion}>
        Cada lección, en <span className="texto-grad">4 pasos</span>
      </h2>
      <ol className={styles.como}>
        {PASOS.map((p, i) => (
          <li key={p.titulo} data-color={p.color}>
            <Pieza nombre={p.pieza} tam="md" estilo="burbuja" color={p.color} decorativa />
            <strong>
              {i + 1}. {p.titulo}
            </strong>
            <span className="nota">{p.texto}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
