import { useState , useEffect} from 'react'
import './App.css'
import { ThemeProvider } from './Context/Theme'
import ThemeButton from './components/ThemeButton'
import Card from './components/Card'

function App() {
  const [thememode, setThememode] = useState("light")

  const darkTheme = () => {
    setThememode("dark")
    // document.documentElement.classList.add("dark")
  }

  const lightTheme = () => {
    setThememode("light")
    // document.documentElement.classList.remove("dark")
  }

  useEffect(() =>{
    document.querySelector("html").classList.remove("light", "dark") 
    document.querySelector("html").classList.add(thememode)
  }, [thememode])

  return (
    <ThemeProvider value={{ thememode, darkTheme, lightTheme}}>
    <div className="flex flex-wrap min-h-screen items-center">
      <div className="w-full">
        <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
          <ThemeButton/>
        </div>

        <div className="w-full max-w-sm mx-auto">
          <Card/>
        </div>
      </div>
    </div>
    </ThemeProvider>
  )
}

export default App
