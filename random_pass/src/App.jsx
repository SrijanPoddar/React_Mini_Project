import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(8)
  const [num_allowed, setNum_allowed] = useState(false)
  const [character_allowed, setCharacter_allowed] = useState(false)
  const [password, setPassword] = useState("")


  // ref hook 
  const password_ref = useRef(null)

  const password_generator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (num_allowed) {
      str += "0123456789"
    }
    if (character_allowed) {
      str += "!@#$%^&*()`~?><,./;'[]{}|"
    }
    for (let i = 0; i < length; i++) {
      pass += str.charAt(Math.floor(Math.random() * str.length))
    }
    setPassword(pass)
  }, [length, num_allowed, character_allowed, setPassword])

  const CopyPasswordToClipBoard = useCallback(() => {
    password_ref.current?.select();
    password_ref.current?.setSelectionRange(0,25)
    window.navigator.clipboard.writeText(password)
   }, [password])

  useEffect(() => {
    password_generator()
  }, [length, num_allowed, character_allowed, password_generator])

  return (
    <>
      <h1 className="text-4xl font-bold text-center py-8 text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-md">
        Password Generator
      </h1>

      <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-lg px-6 py-6 mt-10">
        <div className="flex items-center shadow rounded-lg overflow-hidden mb-6 border">
          <input
            type="text"
            value={password}
            placeholder="Generated password"
            className="w-full py-2 px-3 text-gray-700 focus:outline-none"
            readOnly
            ref={password_ref}
          />
          <button
            onClick={CopyPasswordToClipBoard}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 transition-colors"
          >
            Copy
          </button>
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 font-medium mb-2">
            Length: <span className="font-bold text-blue-500">{length}</span>
          </label>
          <input
            type="range"
            min={8}
            max={20}
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full cursor-pointer accent-blue-500"
          />
        </div>
        <div className="flex items-center gap-4 mb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={num_allowed}
              onChange={() => setNum_allowed(prev => !prev)}
              className="accent-blue-500"
            />
            <span className="text-gray-700">Include Numbers</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={character_allowed}
              onChange={() => setCharacter_allowed(prev => !prev)}
              className="accent-blue-500"
            />
            <span className="text-gray-700">Include Symbols</span>
          </label>
        </div>
      </div>
    </>
  )
}

export default App
