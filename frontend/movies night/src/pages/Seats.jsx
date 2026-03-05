import React from 'react'
import { useContext } from 'react'
import { useParams } from 'react-router'
import { MovieContext } from '../store/Movies'
import "./Seats.css"
function Seats() {
    const {id} = useParams()
    const {movies } = useContext(MovieContext)
    const movie = movies.find(item => item.imdbID = id)
  return (
    <div className='main-page'>
        <div className='header-page'>
            <div>
                <h1>Choose your seat</h1>
                <h3>Movie details</h3>
                <p>{movie.imdbID}</p>
            </div>
            <div className='right-header'>
                <p className='red'></p>
                 <h4>Available</h4>
                 <p className='green'></p>
                 <h4>Taken</h4>
                 <button className='reset'>Reset</button>

            </div>

        </div>
        <div className='middle'>

            <div>
                <div className='screen'></div>
                <h3 className='screen-title'>Screen</h3>
            </div>
            <div className='screan-grid'>

                
            </div>


        </div>

      
    </div>
  )
}

export default Seats
