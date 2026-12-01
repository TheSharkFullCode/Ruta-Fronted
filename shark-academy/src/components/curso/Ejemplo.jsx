import BloqueCodigo from '../ui/BloqueCodigo.jsx';
import TextoRico from '../ui/TextoRico.jsx';
import styles from './Curso.module.css';

/** El ejemplo resuelto de una lección, con el código y su explicación línea a línea */
export default function Ejemplo({ ejemplo, titulo = true }) {
  return (
    <article className={styles.concepto}>
      {titulo && <h3 className={styles.tituloConcepto}>💡 Ejemplo: {ejemplo.titulo}</h3>}
      <TextoRico texto={ejemplo.texto} />
      <BloqueCodigo codigo={ejemplo.codigo} />
      <p className={styles.subtitulo}>Qué está pasando</p>
      <ol className={styles.explicacion}>
        {ejemplo.explicacion.map((linea) => (
          <TextoRico key={linea} texto={linea} como="li" />
        ))}
      </ol>
    </article>
  );
}
