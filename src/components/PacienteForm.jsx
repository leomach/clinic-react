import { Component } from 'react'

class PacienteForm extends Component {
  constructor(props) {
    super(props)
    this.state = {
      nome: '',
      idade: '',
      cidade: '',
      sexo: '',
      atendimento: '',
    }

    this.handleChange = this.handleChange.bind(this)
    this.handleSubmit = this.handleSubmit.bind(this)
  }

  handleChange(event) {
    const { name, value } = event.target
    this.setState({ [name]: value })
  }

  handleSubmit(event) {
    event.preventDefault()

    const { nome, idade, cidade, sexo, atendimento } = this.state

    const mensagem =
      `Paciente ${nome}\n` +
      `Idade: ${idade} anos\n` +
      `Cidade: ${cidade}\n` +
      `Sexo: ${sexo}\n` +
      `Tipo de atendimento: ${atendimento}`

    alert(mensagem)

    if (this.props.onCadastrar) {
      this.props.onCadastrar({ nome, idade, cidade, sexo, atendimento })
    }

    this.setState({
      nome: '',
      idade: '',
      cidade: '',
      sexo: '',
      atendimento: '',
    })
  }

  render() {
    const { nome, idade, cidade, sexo, atendimento } = this.state

    return (
      <section className="card">
        <h2 className="card-titulo">Cadastro de Pacientes</h2>
        <p className="card-descricao">
          Preencha os dados do paciente para a campanha de prevenção.
        </p>

        <form className="formulario" onSubmit={this.handleSubmit}>
          <div className="campo">
            <label htmlFor="nome">Nome do paciente</label>
            <input
              type="text"
              id="nome"
              name="nome"
              value={nome}
              onChange={this.handleChange}
              placeholder="Ex.: João da Silva"
              required
            />
          </div>

          <div className="linha">
            <div className="campo">
              <label htmlFor="idade">Idade</label>
              <input
                type="number"
                id="idade"
                name="idade"
                value={idade}
                onChange={this.handleChange}
                placeholder="Ex.: 35"
                min="0"
                max="130"
                required
              />
            </div>

            <div className="campo">
              <label htmlFor="cidade">Cidade</label>
              <input
                type="text"
                id="cidade"
                name="cidade"
                value={cidade}
                onChange={this.handleChange}
                placeholder="Ex.: Recife"
                required
              />
            </div>
          </div>

          <div className="linha">
            <div className="campo">
              <label htmlFor="sexo">Sexo</label>
              <select
                id="sexo"
                name="sexo"
                value={sexo}
                onChange={this.handleChange}
                required
              >
                <option value="">Selecione...</option>
                <option value="Masculino">Masculino</option>
                <option value="Feminino">Feminino</option>
                <option value="Outro">Outro</option>
              </select>
            </div>

            <div className="campo">
              <label htmlFor="atendimento">Tipo de atendimento</label>
              <select
                id="atendimento"
                name="atendimento"
                value={atendimento}
                onChange={this.handleChange}
                required
              >
                <option value="">Selecione...</option>
                <option value="Consulta">Consulta</option>
                <option value="Exame">Exame</option>
                <option value="Retorno">Retorno</option>
                <option value="Emergência">Emergência</option>
              </select>
            </div>
          </div>

          <button type="submit" className="botao">
            Cadastrar
          </button>
        </form>
      </section>
    )
  }
}

export default PacienteForm
