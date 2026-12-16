import { Route, Routes } from 'react-router-dom'
import FavoritesProvider from './context/FavoritesContext';
import './App.css'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import NotFound from './pages/NotFound/NotFound'
import Countries from './pages/Countries/Countries'
import Search from './pages/Search/Search'
import MyCollection from './pages/MyCollection/MyCollection'

function App() {
  
  return (
    <>
      <FavoritesProvider>
        <Routes>
          <Route path='/' element={<Layout />}>
            <Route index element={<Home />} />
            <Route path='/land/:alpha3Code' element={<Countries />} />
            <Route path='/sok' element={<Search />} />
            <Route path='/samling' element={<MyCollection />} />
            <Route path='*' element={<NotFound />} />
          </Route>
        </Routes>
      </FavoritesProvider>
    </>
  );
}

export default App;
