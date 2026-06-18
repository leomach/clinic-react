import { Component } from 'react'

class ListaPacientes extends Component {
  render() {
    const { pacientes } = this.props

    if (!pacientes || pacientes.length === 0) return null

    return (
      <section className="secao-pacientes">
        <div className="secao-pacientes-cabecalho">
          <h2 className="secao-titulo">Pacientes Cadastrados</h2>
          <span className="secao-contador">{pacientes.length}</span>
        </div>

        <div className="grade-pacientes">
          {pacientes.map((p, i) => (
            <div key={i} className="card-paciente">
              <div className="card-paciente-topo">
                <div className="card-paciente-avatar">
                  {p.nome.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="card-paciente-nome">{p.nome}</p>
                  <p className="card-paciente-cidade">{p.cidade}</p>
                </div>
              </div>

              <div className="card-paciente-detalhes">
                <div className="card-detalhe">
                  <span className="card-detalhe-rotulo">Idade</span>
                  <span className="card-detalhe-valor">{p.idade} anos</span>
                </div>
                <div className="card-detalhe">
                  <span className="card-detalhe-rotulo">Sexo</span>
                  <span className="card-detalhe-valor">{p.sexo}</span>
                </div>
                <div className="card-detalhe">
                  <span className="card-detalhe-rotulo">Atendimento</span>
                  <span className="card-detalhe-valor">{p.atendimento}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    )
  }
}

export default ListaPacientes
