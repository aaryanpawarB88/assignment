import React from 'react'
import { useState } from 'react'

const Card = () => {
    const [player,setPlayer] = useState({Name : "",
                                        role : "",
                                        Country : ""})
    
  return (
    <>
     <h1 className="text-center bg-warning text-white p-3 rounded">Player Info</h1>
    <div className="container">
        <button className='btn btn-warning ms-2 p-1' onClick={()=>setPlayer({Name:"Virat Kohli",
                            role:"Batsman",
                            Country:"India"})}>Virat Kohli</button>
        <button className='btn btn-warning ms-2 p-1' onClick={()=>setPlayer({Name:"Adam Gilchrist",
                            role:"Wicket-Keeper",
                            Country:"Australia"})}>Adam Gilchrist</button>
        <button className='btn btn-warning ms-2 p-1' onClick={()=>setPlayer({Name:"Hardik Pandya",
                            role:"All-Rounder",
                            Country:"India"})}>Hardik Pandya</button>
        <div>
        <p className='mt-4 btn btn-secondary'>Name : {player.Name}</p>
        <p className='mt-4 ms-2 btn btn-secondary'>Role : {player.role}</p>
        <p className='mt-4 ms-2 btn btn-secondary '>Country : {player.Country}</p>
        </div>
        
    </div></>
  )
}

export default Card