import React from 'react'
import { MovieContext, Movies } from '../store/Movies'
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'
function HomePage({items}) {
   
    
    const {movies , search , setSearch , error} = useContext(MovieContext)
    
    

    
    const pickMovie = movies.filter(movie => movie.Title.toLowerCase().includes(search.toLowerCase()))

    
  return (
    <div>
        <h1>Movie Night</h1>
        <input type='text' placeholder='search for a movie' value={search} onChange={(e)=>setSearch(e.target.value)}></input>
        <div className='grid'>
            {pickMovie.map(items =>{return (
                <div className='card' key={items.imdbID}>
                    <img src={items.Images} alt="#" width="100%" title={items.Title}/>
                    <h3 className='bottom-left'>{items.Title}</h3>
                    <div className='year'><h3>Year</h3><h4>{items.Year}</h4></div>
                    <div className='year'><h3>Runtime</h3><h5>{items.Runtime}</h5></div>
                    <div className='year'><h3>Genre</h3><h4>{items.Genre}</h4></div>
                    <div className='year'><h3>Language</h3><h4>{items.Language}</h4></div>
                    <Link className='seat' to={`/movies/${items.imdbID}`} >Select seat</Link>
                </div>)
            })}
        </div>
      
    </div>
  )
}

export default HomePage
