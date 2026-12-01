import Menu from './components/Menu'
import Portada from './components/Portada'
import Generos from './components/Generos'
import Caracteristicas from './components/Caracteristicas'
import Reparto from './components/Reparto'
import Opiniones from './components/Opiniones'
import Final from './components/Final'
import Pie from './components/Pie'

function App() {
  return (
    //Cada parte de la web es un componente, aquí solo las ponemos en orden. El menú y el pie van fuera del main porque no son el contenido
    <>
      <Menu />
      <main>
        <Portada />
        <Generos />
        <Caracteristicas />
        <Reparto />
        <Opiniones />
        <Final />
      </main>
      <Pie />
    </>
  )
}

export default App
