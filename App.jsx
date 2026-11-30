import { useState } from 'react'
import Button from './components/Button'

function App() {
  
  const [idade, setIdade] = useState(18)
  const [nome, setNome] = useState('')

  return (
    <>
    <div>
    <h1>minha idade : {idade}</h1>
    <h1>meu nome : {nome}</h1>
    <input
    type="text"
    value={nome}
    onChange={(e) => setNome(e.target.value)}
    />
    <input
    type="number"
    value= {idade}
    onChange={(e) => setIdade(e.target.value)}
    />
    <Button onClick={() => setIdade(idade + 1)}> 
      Incrementar Idade
    </Button>
    </div>
    </>
  )
}

export default App
