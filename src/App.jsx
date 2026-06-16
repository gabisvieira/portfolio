import { BrowserRouter, Routes, Route } from 'react-router';
import Inicio from './paginas/Inicio/Inicio'
import SobreMim from './paginas/SobreMim/SobreMim'
import './App.css'
import Menu from './Componentes/Menu/Menu';
import Rodape from './Componentes/Rodape/Rodape';
import PaginaPadrao from './Componentes/PaginaPadrao/PaginaPadrao';

console.log(window.location);

const App = () => {
  return(
    <BrowserRouter>
      <Menu />
      <Routes>
      <Route path="/" element={<PaginaPadrao />}>
      <Route index element={<Inicio />} />
      <Route path="sobremim" element={<SobreMim />} />
      <Route path="*" element={<div>404 - Página não encontrada</div>} />
      </Route>
      </Routes>
      <Rodape/>
    </BrowserRouter>
  )
}

export default App