import { useId, useState } from 'react';
import TextoRico from '../ui/TextoRico.jsx';
import styles from './Ejercicio.module.css';

/** La guía de tareas del ejercicio: vas tachando cada paso según lo haces */
export default function GuiaPasos({ pasos }) {
  const id = useId();
  const [tachados, setTachados] = useState([]);
  const alternar = (i) => setTachados((t) => (t.includes(i) ? t.filter((x) => x !== i) : [...t, i]));

  return (
    <div className={styles.guia}>
      <p className={styles.tituloGuia}>
        📋 Guía paso a paso <span>{tachados.length}/{pasos.length}</span>
      </p>
      <ol className={styles.pasos}>
        {pasos.map((paso, i) => (
          <li key={paso} className={tachados.includes(i) ? styles.tachado : ''}>
            <input id={`${id}-${i}`} type="checkbox" checked={tachados.includes(i)} onChange={() => alternar(i)} />
            <label htmlFor={`${id}-${i}`}>
              <TextoRico texto={paso} como="span" />
            </label>
          </li>
        ))}
      </ol>
    </div>
  );
}
