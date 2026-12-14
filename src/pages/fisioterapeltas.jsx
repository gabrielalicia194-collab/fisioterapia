import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Medicos.css'

function Fisioterapeltas() {
    const fisioterapeltas = [
        { id: 1, nome: 'Dr. João Silva', email: 'joao@clinica.com', especialidade: 'Traumato-ortopédica' },
        { id: 2, nome: 'Dra. Maria Souza', email: 'maria@clinica.com', especialidade: 'Cardiorrespiratória' },
        { id: 3, nome: 'Dr. Pedro Santos', email: 'pedro@clinica.com', especialidade: 'Neurofuncional' }
    ]

    return (
        <PaginaLayout>
            <div className="pagina-fisioterapeltas">
                <div className="cabecalho-fisioterapeltas">
                    <h1>fisioterapeltas cadastrados</h1>
                    <Botao type="button">Novo fisioterapelta</Botao>
                </div>

                <table className="tabela-fisioterapeltas">
                    <thead>
                        <tr>
                            <th>Nome</th>
                            <th>E-mail</th>
                            <th>Especialidade</th>
                            <th>Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {fisioterapeltas.map((fisioterapelta) => (
                            <tr key={fisioterapelta.id}>
                                <td>{fisioterapelta.nome}</td>
                                <td>{fisioterapelta.email}</td>
                                <td>{fisioterapelta.especialidade}</td>
                                <td>
                                    <button className="botao-acao">
                                        Editar
                                    </button>
                                    <button className="botao-acao botao-excluir">
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </PaginaLayout>
    )
}

export default Fisioterapeltas