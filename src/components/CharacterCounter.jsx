import { useState } from "react";

const CharacterCounter = () => {
  const [sent, setSent] = useState('')
  const [charLength,setCharLength] = useState(0)
  const [wordLength,setWordLength] = useState(0)

  function handleCount(){
    setCharLength(sent.length)
    setWordLength(sent.split(" ").length)
  }
  
  return (
    <>
      <h1 className="text-center bg-warning text-white p-3 rounded">Live Character Counter</h1>
      <div className="container">
        <input type="text" placeholder="enter sentence here" 
        onChange={(e)=>setSent(e.target.value)}
        />
        <p>Text :{sent}</p>
        <button onClick={()=>handleCount()}>Submit</button>
        <p>Character Count :{charLength}</p>
        <p>Word Count :{wordLength}</p>
      </div>
    </>
  )
}

export default CharacterCounter;
