import TextoRico from '../ui/TextoRico.jsx';
import EditorWeb from './EditorWeb.jsx';
import TerminalDemo from './TerminalDemo.jsx';
import styles from './Curso.module.css';

const DEMOS = { terminal: TerminalDemo, web: EditorWeb };

/** La demo en vivo de una lección: terminal de práctica o editor de HTML */
export default function Demo({ demo }) {
  const Componente = DEMOS[demo.tipo];
  return (
    <div className={styles.demoCaja}>
      <TextoRico texto={`🧪 ${demo.instrucciones}`} />
      <Componente demo={demo} />
    </div>
  );
}
