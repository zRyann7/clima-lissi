export default function DailyForecast({ proximosDias, formatarTemp }) {
  return (
    <section className="bloco">
      <h3>Próximos dias</h3>
      <div className="lista-dias">
        {proximosDias.map((dia) => (
          <div className="linha-dia" key={dia.data}>
            <span className="dia-nome">{dia.diaSemana}</span>
            <div className="dia-icone">
              <img
                src={`https://openweathermap.org/img/wn/${dia.icone}.png`}
                alt={dia.descricao}
              />
              <span>{dia.descricao}</span>
            </div>
            <strong>
              {formatarTemp(dia.min)} / {formatarTemp(dia.max)}
            </strong>
          </div>
        ))}
      </div>
    </section>
  );
}