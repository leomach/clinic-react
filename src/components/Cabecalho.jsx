import { Component } from 'react'

class Cabecalho extends Component {
  render() {
    const { nome } = this.props
    return (
      <header className="cabecalho">
        <div className="cabecalho-logo">+</div>
        <div>
          <h1 className="cabecalho-titulo">{nome}</h1>
          <p className="cabecalho-subtitulo">
            Campanha de Prevenção à Saúde
          </p>
        </div>
      </header>
    )
  }
}

export default Cabecalho
