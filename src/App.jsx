import { useState , useCallback, useEffect, useRef} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // ===== STATES =====
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)

  // Default text on fresh load
  const [password, setPassword] = useState('Password')

  // Flags
  const [hasGenerated, setHasGenerated] = useState(false)
  const [copied, setCopied] = useState(false)
  const [generated, setGenerated] = useState(false)

  const passwordRef = useRef(null)

  // ===== PASSWORD GENERATOR =====
  const generatePassword = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*()_+"

    for (let i = 0; i < length; i++) {
      const index = Math.floor(Math.random() * str.length)
      pass += str.charAt(index)
    }

    setPassword(pass)
    setHasGenerated(true)

    // UI feedback
    setGenerated(true)
    setTimeout(() => setGenerated(false), 1500)
  }, [length, numberAllowed, charAllowed])

  // ===== AUTO-REGENERATE AFTER FIRST GENERATION =====
  useEffect(() => {
    if (hasGenerated) {
      generatePassword()
    }
  }, [length, numberAllowed, charAllowed, hasGenerated, generatePassword])

  // ===== COPY TO CLIPBOARD =====
  const copyPasswordToClipboard = () => {
    if (!hasGenerated) return

    navigator.clipboard.writeText(password)
    passwordRef.current?.select()

    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 bg-gray-800 text-orange-700">

      <h1 className="text-white text-center my-3">
        Password Generator
      </h1>

      {/* PASSWORD DISPLAY */}
      <div className="flex shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          readOnly
          ref={passwordRef}
          className={`outline-none w-full py-1 px-3 bg-white
            ${hasGenerated ? 'text-black' : 'text-gray-400'}`}
        />

        <button
          onClick={copyPasswordToClipboard}
          disabled={!hasGenerated}
          className={`outline-none px-3 py-0.5 shrink-0 text-white transition
            ${copied
              ? 'bg-green-600'
              : hasGenerated
                ? 'bg-orange-700 hover:bg-orange-400'
                : 'bg-gray-500 cursor-not-allowed'
            }`}
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>

      {/* CONTROLS */}
      <div className="flex flex-col gap-3 text-sm">

        {/* LENGTH SLIDER */}
        <div className="flex items-center gap-x-2">
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="cursor-pointer accent-orange-700 w-full"
          />
          <span>Length: {length}</span>
        </div>

        {/* CHECKBOXES */}
        <div className="flex gap-x-4">
          <label className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed(prev => !prev)}
              className="accent-orange-700"
            />
            Numbers
          </label>

          <label className="flex items-center gap-x-1">
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed(prev => !prev)}
              className="accent-orange-700"
            />
            Characters
          </label>
        </div>

        {/* GENERATE BUTTON */}
        <button
          onClick={generatePassword}
          className={`outline-none py-1 rounded text-white transition
            ${generated ? 'bg-green-600' : 'bg-orange-700 hover:bg-orange-400'}`}
        >
          {generated ? 'Generated!' : 'Generate Password'}
        </button>

      </div>
    </div>
  )
}


export default App
