import { Component } from 'react'
import Cabecalho from './components/Cabecalho'
import PacienteForm from './components/PacienteForm'
import Relogio from './components/Relogio'
import ListaPacientes from './components/ListaPacientes'
import './App.css'

class App extends Component {
  constructor(props) {
    super(props)
    this.state = { pacientes: [] }
    this.adicionarPaciente = this.adicionarPaciente.bind(this)
  }

  adicionarPaciente(paciente) {
    this.setState(prev => ({
      pacientes: [paciente, ...prev.pacientes],
    }))
  }

  render() {
    const { pacientes } = this.state

    return (
      <div className="app">
        <Cabecalho nome="Clínica Saúde+" />

        <main className="conteudo">
          <PacienteForm onCadastrar={this.adicionarPaciente} />
          <Relogio />
        </main>

        <ListaPacientes pacientes={pacientes} />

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
