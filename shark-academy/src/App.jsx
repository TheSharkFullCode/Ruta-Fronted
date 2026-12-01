import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import InicioPage from './features/inicio/InicioPage.jsx';

const RedirigirRecorrido = lazy(() => import('./features/recorrido/RedirigirRecorrido.jsx'));
const RecorridoPage = lazy(() => import('./features/recorrido/RecorridoPage.jsx'));
const TeoriaPage = lazy(() => import('./features/teoria/TeoriaPage.jsx'));
const EjerciciosPage = lazy(() => import('./features/ejercicios/EjerciciosPage.jsx'));
const NoEncontrada = lazy(() => import('./pages/NoEncontrada.jsx'));

/** Rutas de la academia. Inicio se carga al momento; el resto, solo cuando se visita */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<InicioPage />} />
        <Route path="recorrido" element={<RedirigirRecorrido />} />
        <Route path="recorrido/:leccionId/:numero" element={<RecorridoPage />} />
        <Route path="teoria" element={<TeoriaPage />} />
        <Route path="ejercicios" element={<EjerciciosPage />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}
