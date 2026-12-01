export default function HourlyForecast({ porHora, formatarTemp }) {
  return (
    <section className="bloco">
      <h3>Próximas horas</h3>
      <div className="lista-horas">
        {porHora.map((item, index) => (
          <div className="card-hora" key={index}>
            <span>{item.hora}</span>
            <img
              src={`https://openweathermap.org/img/wn/${item.icone}@2x.png`}
              alt={item.descricao}
            />
            <strong>{formatarTemp(item.temp)}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}