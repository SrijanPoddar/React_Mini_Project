import { useState } from 'react'
import './App.css'

function App() {
  let [color, setColor] = useState("Black")

  return (
    <>
      <div className="h-screen w-full duration-200" style={{ backgroundColor: color }}>
        <div className="flex fixed flex-wrap justify-center bottom-10 inset-x-0 px-2 gap-3">
          <div className="flex gap-3 flex-wrap justify-center bg-white shadow-lg rounded-full px-5 py-3">
            <button onClick={() => setColor("olive")} className="outline-none px-4 rounded-full shadow-2xl hover:opacity-80 transition" style={{ backgroundColor: "olive" }}>Olive</button>
            <button onClick={() => setColor("red")} className="outline-none px-4 rounded-full shadow-2xl hover:opacity-80 transition" style={{ backgroundColor: "red" }}>Red</button>
            <button onClick={() => setColor("blue")} className="outline-none px-4 rounded-full shadow-2xl hover:opacity-80 transition" style={{ backgroundColor: "blue" }}>Blue</button>
            <button onClick={() => setColor("orange")} className="outline-none px-4 rounded-full shadow-2xl hover:opacity-80 transition" style={{ backgroundColor: "orange" }}>Orange</button>
            <button onClick={() => setColor("green")} className="outline-none px-4 rounded-full shadow-2xl hover:opacity-80 transition" style={{ backgroundColor: "green" }}>Green</button>
            <button onClick={() => setColor("violet")} className="outline-none px-4 rounded-full shadow-2xl hover:opacity-80 transition" style={{ backgroundColor: "violet" }}>Violet</button>
            <button onClick={() => setColor("pink")} className="outline-none px-4 rounded-full shadow-2xl hover:opacity-80 transition" style={{ backgroundColor: "pink" }}>Pink</button>
            <button onClick={() => setColor("grey")} className="outline-none px-4 rounded-full shadow-2xl hover:opacity-80 transition" style={{ backgroundColor: "grey" }}>Grey</button>
          </div>
        </div>
      </div>

    </>
  )
}

export default App
