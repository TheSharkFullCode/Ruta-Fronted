import { trocear } from '../../utils/texto.js';

/** Un texto con `código`, **negrita** y *cursiva* dentro, sin innerHTML */
export default function TextoRico({ texto, como: Etiqueta = 'p' }) {
  return (
    <Etiqueta>
      {trocear(texto).map((trozo, i) => {
        if (trozo.tipo === 'codigo') return <code key={i}>{trozo.texto}</code>;
        if (trozo.tipo === 'negrita') return <strong key={i}>{trozo.texto}</strong>;
        if (trozo.tipo === 'cursiva') return <em key={i}>{trozo.texto}</em>;
        return <span key={i}>{trozo.texto}</span>;
      })}
    </Etiqueta>
  );
}
