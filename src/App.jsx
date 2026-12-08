import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import Lander from './pages/Lander/Lander'
import Sok from './pages/Sok/Sok'
import MinSamling from './pages/Min-Samling/MinSamling'
import NotFound from './pages/NotFound/NotFound'

function App() {
 
  return (
<>
<Routes>
  <Route path='/' element={<Layout />}>
    <Route index element={<Home />} />
      <Route path='/land/:alpha3Code' element={<Lander />} />
      <Route path='/sok' element={<Sok />} />
      <Route path='/min-samling' element={<MinSamling />} />
      <Route path='*' element={<NotFound />} />

  </Route>
</Routes>
</>    
  )
}

export default App
