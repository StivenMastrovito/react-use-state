import languages from './assets/languages'
import './App.css'
import { useState } from 'react'
import Button from './assets/components/button';


function App() {
  const [index, letindex] = useState(-1);
  return (
    <>
      <h1>DIVENTA PROGRAMMATORE WEB</h1>
      <div className='ml-30'>
        {languages.map(elem => (
          <Button key={elem.id} 
            elem={elem}
            aggiornaIndex = {()=>{index === elem.id - 1 ? letindex(-1) : letindex(elem.id - 1)}}/>
        ))}
      </div>
      <p className='ml-30'>{index >= 0 ? languages[index].description : "Scegli un linguaggio"}</p>
    </>
  )
}

export default App
