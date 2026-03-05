import React from 'react'
import { useContext } from 'react'
import { useParams } from 'react-router'
import { MovieContext } from '../store/Movies'
import { Link } from 'react-router-dom'
import "./Details.css"
function Details({items}) {

    const {id} = useParams()
    const {movies} = useContext(MovieContext)

    const movie = movies.find(item => item.imdbID == id)
    console.log();
    
    

  return (
    <main>
    <h2 className='main-title'>{movie.Title}</h2>
    <div className='details'>
      
      <img src={movie.posterURL} width="300" height="500" />
    <section className='main-1'>
        
      <div className='rating'>
        <p>IMDB: {movie.imdbRating}</p>
        <p>Votes:{movie.imdbVotes}</p>
        <p>Metascore:{movie.Metascore}</p>
      </div>
      <div className='story'>
        <h1>Story</h1>
      <p>{movie.Plot}</p>
      </div>
      <div className='movie'>
        <div className='movie-card'>
            <h3>MovieID</h3>
            <p>{movie.imdbID}</p>

      </div>
      <div className='movie-card'>
        <h3>Year</h3>
        <p>{movie.Year}</p>
      </div>

      </div>
      <div className='bottoms'>
        <Link className='to-seat' to={`/movies/${movie.imdbID}/seats`} >Select seat</Link>
        <Link className='to-home' to={`/`} >back to list</Link>
      </div>
   
     </section>
    </div>
   
    </main>
  )
}

export default Details
