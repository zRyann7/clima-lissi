export default function CurrentWeather({ atual, formatarTemp }) {
  return (
    <>
      <section className="card-principal">
        <div>
          <h2>
            {atual.name}, {atual.sys.country}
          </h2>
          <p className="descricao">{atual.weather[0].description}</p>
          <div className="temp-atual">{formatarTemp(atual.main.temp)}</div>
          <p className="min-max">
            Mín: {formatarTemp(atual.main.temp_min)} • Máx:{' '}
            {formatarTemp(atual.main.temp_max)}
          </p>
        </div>
        <img
          src={`https://openweathermap.org/img/wn/${atual.weather[0].icon}@4x.png`}
          alt={atual.weather[0].description}
        />
      </section>

      <section className="grid-metricas">
        <div className="metrica">
          <span>Sensação</span>
          <strong>{formatarTemp(atual.main.feels_like)}</strong>
        </div>
        <div className="metrica">
          <span>Umidade</span>
          <strong>{atual.main.humidity}%</strong>
        </div>
        <div className="metrica">
          <span>Vento</span>
          <strong>{Math.round(atual.wind.speed * 3.6)} km/h</strong>
        </div>
        <div className="metrica">
          <span>Pressão</span>
          <strong>{atual.main.pressure} hPa</strong>
        </div>
      </section>
    </>
  );
}