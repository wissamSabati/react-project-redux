import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Create from './components/Create'
import Update from './components/Update'
import 'bootstrap/dist/css/bootstrap.min.css'

function App() {
  return (
    //faire le routing coté navigateur, pour que les routes soient gérées par le navigateur et pas par le serveur
  <BrowserRouter>  
  <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/add' element={<Create />} />
    <Route path='/edit/:id' element={<Update />} /> 
  </Routes>
  </BrowserRouter>
   //le :id est un paramètre dynamique qui permet de récupérer l'id de l'article à éditer

  )
}

export default App
