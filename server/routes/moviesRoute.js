import express from 'express'
import fs from 'fs'
const movies = express()

movies.get('/' ,async (req , res)=>{
        const data = JSON.parse( await fs.promises.readFile('data/movies.json','utf8'))
        console.log(data)
        res.status(200).json({data:data});
        

})

export default movies