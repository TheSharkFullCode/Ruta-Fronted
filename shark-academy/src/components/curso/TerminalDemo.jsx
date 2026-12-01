import { useEffect, useRef } from 'react';
import { useTerminal } from '../../hooks/useTerminal.js';
import Misiones from './Misiones.jsx';
import styles from './TerminalDemo.module.css';

/** Terminal de práctica: escribes comandos de verdad y cumples misiones */
export default function TerminalDemo({ demo }) {
  const t = useTerminal(demo);
  const fin = useRef(null);
  useEffect(() => {
    fin.current?.scrollIntoView({ block: 'nearest' });
  }, [t.lineas]);

  return (
    <div className={styles.demo}>
      <Misiones misiones={demo.misiones} actual={t.mision} alReiniciar={t.reiniciar} />
      <div className={styles.terminal}>
        <div className={styles.barra} aria-hidden="true">
          <span /> <span /> <span />
        </div>
        <div className={styles.pantalla} role="log" aria-live="polite" aria-label="Salida de la terminal">
          {t.lineas.map((l, i) => (
            <pre key={i} className={styles[l.tipo]}>
              {l.tipo === 'comando' ? `${l.ruta} $ ${l.texto}` : l.texto}
            </pre>
          ))}
          <form className={styles.entrada} onSubmit={(e) => (e.preventDefault(), t.enviar())}>
            <label htmlFor="comando" className={styles.prompt}>
              {t.ruta} $
            </label>
            <input id="comando" value={t.entrada} onChange={(e) => t.setEntrada(e.target.value)} autoComplete="off" spellCheck="false" />
          </form>
          <span ref={fin} />
        </div>
      </div>
    </div>
  );
}
