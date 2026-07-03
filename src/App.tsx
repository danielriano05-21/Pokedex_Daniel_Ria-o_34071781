import Navbar from './components/Navbar'
import Home from './pages/Home'
import PokemonDetail from './pages/PokemonDetail'
import { Routes, Route } from "react-router-dom"

function App() {

  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokemon/:id" element={<PokemonDetail />} />
      </Routes>

    </>
  )
}

export default App