import { useState } from 'react'
import './App.css'

function App() {
  const emojis = ['✊', '✋', '✌️']
  const labels = ['Pedra', 'Papel', 'Tesoura']
  const [player, setPlayer] = useState(null)
  const [cpu, setCpu] = useState(null)
  const [playerScore, setPlayerScore] = useState(0)
  const [cpuScore, setCpuScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [result, setResult] = useState('')

  const play = (index) => {
    const cpuIndex = Math.floor(Math.random() * 3)
    setPlayer(index)
    setCpu(cpuIndex)
    setSelected(index)
    const outcome = (index - cpuIndex + 3) % 3
    if (outcome === 0) {
      setResult('Empate!')
    } else if (outcome === 1) {
      setResult('Você Venceu! 🎉')
      setPlayerScore((v) => v + 1)
    } else {
      setResult('Você Perdeu!')
      setCpuScore((v) => v + 1)
    }
  }

  const reset = () => {
    setPlayer(null)
    setCpu(null)
    setPlayerScore(0)
    setCpuScore(0)
    setSelected(null)
    setResult('')
  }

  return (
    <div className="container">
      <h1>Jokenpô</h1>
      <div className="score">
        <span>Você: {playerScore}</span>
        <span>PC: {cpuScore}</span>
      </div>
      <div className="versus">
        <div className="side">
          <div className="label">Você</div>
          <div className="emoji">{player !== null ? emojis[player] : '❓'}</div>
        </div>
        <div className="vs">VS</div>
        <div className="side">
          <div className="label">PC</div>
          <div className="emoji">{cpu !== null ? emojis[cpu] : '❓'}</div>
        </div>
      </div>
      <div className="result">{result}</div>
      <div className="buttons">
        {emojis.map((e, i) => (
          <button
            key={i}
            className={`btn ${selected === i ? 'selected' : ''}`}
            onClick={() => play(i)}
            aria-label={labels[i]}
          >
            {e}
          </button>
        ))}
      </div>
      <button className="reset" onClick={reset}>Reiniciar Jogo</button>
    </div>
  )
}

export default App
