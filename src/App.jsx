import { useEffect, useState } from 'react';
import { buscarClimaCompleto } from './services/weatherService';
import './App.css';

export default function App() {
  const [cidadeInput, setCidadeInput] = useState('');
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');

  async function carregarClima(cidade) {
  if (!cidade.trim()) return;
  setCarregando(true);
  setErro('');

  try {
    const resultado = await buscarClimaCompleto(cidade.trim());
    setDados(resultado);
    setCidadeInput(''); // deixa o campo livre para a próxima busca
  } catch (err) {
    setErro(err.message);
  } finally {
    setCarregando(false);
  }
}

  useEffect(() => {
    carregarClima('Fortaleza');
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    carregarClima(cidadeInput);
  }

  return (
    <main className="container">
      <form className="busca-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={cidadeInput}
          onChange={(e) => setCidadeInput(e.target.value)}
          placeholder="Digite o nome da cidade..."
          aria-label="Cidade"
        />
        <button type="submit" disabled={carregando}>
          {carregando ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {erro && <p className="alerta-erro">{erro}</p>}

      {dados && (
        <>
          <section className="card-principal">
            <div>
              <h1>
                {dados.atual.name}, {dados.atual.sys.country}
              </h1>
              <p className="descricao">{dados.atual.weather[0].description}</p>
              <div className="temp-atual">{Math.round(dados.atual.main.temp)}°C</div>
              <p className="min-max">
                Mín: {Math.round(dados.atual.main.temp_min)}° • Máx:{' '}
                {Math.round(dados.atual.main.temp_max)}°
              </p>
            </div>
            <img
              src={`https://openweathermap.org/img/wn/${dados.atual.weather[0].icon}@4x.png`}
              alt={dados.atual.weather[0].description}
            />
          </section>

          <section className="grid-metricas">
            <div className="metrica">
              <span>Sensação</span>
              <strong>{Math.round(dados.atual.main.feels_like)}°C</strong>
            </div>
            <div className="metrica">
              <span>Umidade</span>
              <strong>{dados.atual.main.humidity}%</strong>
            </div>
            <div className="metrica">
              <span>Vento</span>
              <strong>{Math.round(dados.atual.wind.speed * 3.6)} km/h</strong>
            </div>
            <div className="metrica">
              <span>Pressão</span>
              <strong>{dados.atual.main.pressure} hPa</strong>
            </div>
          </section>

          <section className="bloco">
            <h2>Próximas horas</h2>
            <div className="lista-horas">
              {dados.porHora.map((item, index) => (
                <div className="card-hora" key={index}>
                  <span>{item.hora}</span>
                  <img
                    src={`https://openweathermap.org/img/wn/${item.icone}@2x.png`}
                    alt={item.descricao}
                  />
                  <strong>{item.temp}°</strong>
                </div>
              ))}
            </div>
          </section>

          <section className="bloco">
            <h2>Próximos dias</h2>
            <div className="lista-dias">
              {dados.proximosDias.map((dia) => (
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
                    {dia.min}° / {dia.max}°
                  </strong>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
    </main>
  );
}