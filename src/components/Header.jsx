export default function Header({ unidade, onAlternarUnidade, onVoltarInicio }) {
  return (
    <header className="app-header">
      <div
        className="header-brand"
        onClick={onVoltarInicio}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onVoltarInicio()}
        title="Voltar para a tela inicial"
      >
        <div className="logo-badge" aria-hidden="true">
          ⛅
        </div>
        <div>
          <p className="app-subtitulo">Previsão do tempo em tempo real</p>
        </div>
      </div>

      <button
        type="button"
        className="toggle-unidade"
        onClick={onAlternarUnidade}
        aria-label="Alternar entre Celsius e Fahrenheit"
      >
        <span className={unidade === 'C' ? 'ativo' : ''}>°C</span>
        <span className={unidade === 'F' ? 'ativo' : ''}>°F</span>
      </button>
    </header>
  );
}