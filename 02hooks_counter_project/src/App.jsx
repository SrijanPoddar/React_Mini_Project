import { useState } from 'react'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15);

  const addValue = () => {
    if (counter < 25) {
      setCounter(counter + 1);
    }
  }

  const subtractValue = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  }

  return (
    <>
      <h1>Counter App</h1>
      <h2>Counter value : {counter}</h2>
      <button onClick={addValue}>Increment</button><br /><br />
      <button onClick={subtractValue}>Decrement</button>
    </>
  )
}

export default App
