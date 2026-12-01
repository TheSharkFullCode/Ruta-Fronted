import { useState } from 'react';
import styles from './BloqueCodigo.module.css';

const NOMBRES = { bash: 'Terminal', html: 'HTML', css: 'CSS', js: 'JavaScript', jsx: 'React' };

/** Código en una caja oscura con su lenguaje y un botón para copiarlo */
export default function BloqueCodigo({ codigo }) {
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(codigo.contenido);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1500);
    } catch {
      setCopiado(false);
    }
  };

  return (
    <figure className={styles.bloque}>
      <figcaption className={styles.barra}>
        <span>{NOMBRES[codigo.lenguaje] ?? codigo.lenguaje}</span>
        <button type="button" onClick={copiar} className={styles.copiar}>
          {copiado ? '✓ Copiado' : 'Copiar'}
        </button>
      </figcaption>
      <pre className={styles.pre}>
        <code>{codigo.contenido}</code>
      </pre>
    </figure>
  );
}
