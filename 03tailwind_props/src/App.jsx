import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card.jsx'

<link href="/src/style.css" rel="stylesheet"></link>
function App() {
  return (
    <>
      <h1 className="text-3xl font-bold bg-amber-300 text-black rounded-xl mb-4">Tailwind and props</h1>
      <Card username="Channel 1"/>
      <Card username="Channel 2"/>
    </>
  )
}

export default App
