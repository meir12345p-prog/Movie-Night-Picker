import React from 'react'
import { createContext } from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

export const MovieContext = createContext()

function Movies({children}) {
    const [movies , setMovies] = useState([])
    const [search , setSearch] = useState('')
    const [error , setError] = useState(null)

    useEffect(()=>{
        const getMovies = async () =>{
            try{
                const resolt = await fetch('http://localhost:3015/movies')
                const data = await resolt.json()
                setMovies(data)
            }catch(error){
                    setError(error)
            }
        }

       getMovies() 
    },[])
  return (
    <MovieContext.Provider
     value={{
        movies,search,setSearch,error
     }}
    >

     {children}
    </MovieContext.Provider>
  )
}

export default Movies
