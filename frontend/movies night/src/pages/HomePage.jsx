import React from 'react'
import { MovieContext } from '../store/Movies'
import { useContext } from 'react'

function HomePage() {
    const {movies , search , setSearch , error} = useContext(MovieContext)

  return (
    <div>
        <h1>Movie Night</h1>
        <input type='text' placeholder='search for a movie' value={search} onChange={(e)=>setSearch(e.target.value)}></input>
        <div>
            {movies.map(movie=>(<div))}
        </div>
      
    </div>
  )
}

export default HomePage
