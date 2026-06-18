import { Component } from 'react'
import Cabecalho from './components/Cabecalho'
import PacienteForm from './components/PacienteForm'
import Relogio from './components/Relogio'
import './App.css'

class App extends Component {
  render() {
    return (
      <div className="app">
        <Cabecalho nome="Clínica Saúde+" />

        <main className="conteudo">
          <PacienteForm />
          <Relogio />
        </main>

        <footer className="rodape">
          <small>
            © {new Date().getFullYear()} Clínica Saúde+ — Atividade
            Avaliativa de React
          </small>
        </footer>
      </div>
    )
  }
}

export default App
