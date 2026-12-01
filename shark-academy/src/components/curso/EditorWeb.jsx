import { useState } from 'react';
import styles from './EditorWeb.module.css';

const PLANTILLA = (html) =>
  `<!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><style>body{font-family:system-ui,sans-serif;padding:12px;line-height:1.5}table{border-collapse:collapse}th,td{padding:4px 8px}</style></head><body>${html}</body></html>`;

/** Editor en vivo: escribes HTML a la izquierda y ves el resultado a la derecha al momento */
export default function EditorWeb({ demo }) {
  const [codigo, setCodigo] = useState(demo.html);
  return (
    <div className={styles.editor}>
      <div className={styles.panel}>
        <div className={styles.cabeza}>
          <label htmlFor="editor-html">✏️ Tu HTML</label>
          <button type="button" className={styles.reiniciar} onClick={() => setCodigo(demo.html)}>
            ↺ Original
          </button>
        </div>
        <textarea id="editor-html" className={styles.codigo} value={codigo} onChange={(e) => setCodigo(e.target.value)} spellCheck="false" />
      </div>
      <div className={styles.panel}>
        <p className={styles.cabeza}>👀 Resultado</p>
        <iframe title="Resultado del HTML" className={styles.resultado} sandbox="allow-forms allow-modals" srcDoc={PLANTILLA(codigo)} />
      </div>
    </div>
  );
}
