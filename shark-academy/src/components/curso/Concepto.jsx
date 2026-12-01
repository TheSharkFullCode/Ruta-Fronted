import BloqueCodigo from '../ui/BloqueCodigo.jsx';
import TextoRico from '../ui/TextoRico.jsx';
import styles from './Curso.module.css';

/** Un concepto de teoría: explicación, puntos clave y código si lo tiene */
export default function Concepto({ concepto, titulo = true }) {
  return (
    <article className={styles.concepto}>
      {titulo && <h3 className={styles.tituloConcepto}>{concepto.concepto}</h3>}
      {concepto.texto.map((parrafo) => (
        <TextoRico key={parrafo} texto={parrafo} />
      ))}
      {concepto.puntos && (
        <ul className={styles.puntos}>
          {concepto.puntos.map((punto) => (
            <TextoRico key={punto} texto={punto} como="li" />
          ))}
        </ul>
      )}
      {concepto.codigo && <BloqueCodigo codigo={concepto.codigo} />}
    </article>
  );
}
