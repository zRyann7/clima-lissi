export default function SearchBar({
  valorInput,
  onChangeInput,
  onBuscar,
  carregando,
  cidadeAtual,
  favoritos,
  onAlternarFavorito,
  onSelecionarFavorito,
  mostrarFavoritos,
}) {
  const ehFavorita =
    cidadeAtual &&
    favoritos.some((fav) => fav.toLowerCase() === cidadeAtual.toLowerCase());

  return (
    <section className="busca-wrapper">
      <form className="busca-form" onSubmit={onBuscar}>
        <input
          type="text"
          value={valorInput}
          onChange={(e) => onChangeInput(e.target.value)}
          placeholder="Buscar cidade (ex: Fortaleza, Tokyo, Lisboa)..."
          aria-label="Cidade"
        />
        <button type="submit" disabled={carregando}>
          {carregando ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {mostrarFavoritos && (
        <div className="barra-favoritos">
          {cidadeAtual && (
            <button
              type="button"
              className={`btn-favorito ${ehFavorita ? 'ativo' : ''}`}
              onClick={() => onAlternarFavorito(cidadeAtual)}
            >
              {ehFavorita ? '★ Favoritada' : '☆ Favoritar'}
            </button>
          )}

          <div className="chips-favoritos">
            {favoritos.map((cidade) => (
              <button
                key={cidade}
                type="button"
                className={`chip-cidade ${
                  cidadeAtual?.toLowerCase() === cidade.toLowerCase()
                    ? 'selecionada'
                    : ''
                }`}
                onClick={() => onSelecionarFavorito(cidade)}
              >
                {cidade}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}