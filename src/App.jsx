import { useState } from 'react'
import './App.css'
import CharacterCounter from './components/CharacterCounter'
import ProductPrice from './components/ProductPrice'
import ColorPicker from './components/ColorPicker'
import Card from './components/Card'
import Feedback from './components/Feedback'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <CharacterCounter/>
    <ProductPrice />
    <ColorPicker />
    <Card />  
    <Feedback />
    

    </>
  )
}

export default App
