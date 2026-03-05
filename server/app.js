import express from 'express'
import cors from 'cors'
import movies from './routes/moviesRoute.js'


const app = express()
app.use(cors())


app.use('/' , movies)

app.listen(3015 , ()=>{
    console.log('server running');
    
})