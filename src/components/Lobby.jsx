export default function Lobby({ cidadesSugeridas, onSelecionarCidade }) {
  return (
    <section className="lobby-card">
      <div className="lobby-icone" aria-hidden="true">
        🌤️
      </div>
      <h2>Explore o clima em qualquer lugar</h2>
      <p className="lobby-descricao">
        Digite o nome de uma cidade na barra acima ou selecione um dos atalhos
        abaixo para visualizar temperatura, sensação térmica e previsão para 5 dias.
      </p>

      <div className="lobby-sugestoes">
        <span className="lobby-label">Acesso rápido</span>
        <div className="lobby-botoes">
          {cidadesSugeridas.map((cidade) => (
            <button
              key={cidade}
              type="button"
              className="btn-lobby-cidade"
              onClick={() => onSelecionarCidade(cidade)}
            >
              📍 {cidade}
            </button>
          ))}
        </div>
      </div>

      <div className="lobby-recursos">
        <div className="recurso-item">
          <strong>Tempo Real</strong>
          <span>Temperatura, umidade e vento</span>
        </div>
        <div className="recurso-item">
          <strong>Próximas 24h</strong>
          <span>Variação a cada 3 horas</span>
        </div>
        <div className="recurso-item">
          <strong>5 Dias</strong>
          <span>Mínimas e máximas diárias</span>
        </div>
      </div>
    </section>
  );
}