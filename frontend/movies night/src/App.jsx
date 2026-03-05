import './App.css'
import HomePage from './pages/HomePage'
import { MovieContext, Movies } from './store/Movies'
import {BrowserRouter,Routes , Route} from 'react-router-dom'
import Details from './pages/Details'
import Seats from './pages/seats'
function App() {


  return (
    <>
    <Movies>
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/movies/:id' element={<Details/>}/>
        <Route path='/movies/:id/seats' element={<Seats/>}/>
      </Routes>
      </BrowserRouter>
    </Movies>
      
    </>
  )
}

export default App
