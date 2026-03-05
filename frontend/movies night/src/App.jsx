import './App.css'
import HomePage from './pages/HomePage'
import { MovieContext } from './store/Movies'
import {Routes , Route} from 'react-router-dom'
function App() {


  return (
    <>
    <MovieContext>
      <Routes>
        <Route path = '/' element={<HomePage/>}/>
      </Routes>



    </MovieContext>
      
    </>
  )
}

export default App
