import { Component } from 'react'

class Relogio extends Component {
  constructor(props) {
    super(props)
    this.state = { hora: new Date() }
  }

  componentDidMount() {
    this.timerID = setInterval(() => this.tick(), 1000)
  }

  componentWillUnmount() {
    clearInterval(this.timerID)
  }

  tick() {
    this.setState({ hora: new Date() })
  }

  formatar(valor) {
    return String(valor).padStart(2, '0')
  }

  render() {
    const { hora } = this.state
    const horas = this.formatar(hora.getHours())
    const minutos = this.formatar(hora.getMinutes())
    const segundos = this.formatar(hora.getSeconds())

    const data = hora.toLocaleDateString('pt-BR', {
      weekday: 'long',
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    })

    return (
      <aside className="relogio">
        <span className="relogio-rotulo">Horário atual</span>
        <div className="relogio-display">
          <span>{horas}</span>
          <span className="relogio-separador">:</span>
          <span>{minutos}</span>
          <span className="relogio-separador">:</span>
          <span>{segundos}</span>
        </div>
        <span className="relogio-data">{data}</span>
      </aside>
    )
  }
}

export default Relogio
