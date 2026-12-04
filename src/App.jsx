import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import Lander from './pages/Länder/Lander'
import Sok from './pages/Sök/Sok'
import MinSamling from './pages/Min-Samling/MinSamling'

function App() {
 
  return (
<>
<Routes>
  <Route path='/' element={<Layout />}>
    <Route index element={<Home />} />
    <Route path='/land' element={<Lander />} />
    <Route path='/sok' element={<Sok />} />
    <Route path='/min-samling' element={<MinSamling />} />

  </Route>
</Routes>
</>    
  )
}

export default App
