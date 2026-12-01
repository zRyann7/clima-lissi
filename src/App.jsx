import { useEffect, useState } from 'react';
import { buscarClimaCompleto } from './services/weatherService';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import Lobby from './components/Lobby';
import CurrentWeather from './components/CurrentWeather';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import Footer from './components/Footer';
import './App.css';

const FAVORITOS_INICIAIS = ['Fortaleza', 'São Paulo', 'Rio de Janeiro'];

export default function App() {
  const [cidadeInput, setCidadeInput] = useState('');
  const [dados, setDados] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState('');
  const [unidade, setUnidade] = useState('C');
  const [favoritos, setFavoritos] = useState(() => {
    const salvos = localStorage.getItem('clima_lissi_favoritos');
    return salvos ? JSON.parse(salvos) : FAVORITOS_INICIAIS;
  });

  useEffect(() => {
    localStorage.setItem('clima_lissi_favoritos', JSON.stringify(favoritos));
  }, [favoritos]);

  async function carregarClima(cidade) {
    if (!cidade.trim()) return;
    setCarregando(true);
    setErro('');

    try {
      const resultado = await buscarClimaCompleto(cidade.trim());
      setDados(resultado);
      setCidadeInput('');
    } catch (err) {
      setErro(err.message);
    } finally {
      setCarregando(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    carregarClima(cidadeInput);
  }

  function handleVoltarInicio() {
    setDados(null);
    setErro('');
    setCidadeInput('');
  }

  function handleAlternarFavorito(cidade) {
    setFavoritos((prev) => {
      const existe = prev.some((item) => item.toLowerCase() === cidade.toLowerCase());
      if (existe) {
        return prev.filter((item) => item.toLowerCase() !== cidade.toLowerCase());
      }
      return [...prev, cidade];
    });
  }

  function formatarTemp(tempCelsius) {
    if (unidade === 'F') {
      return `${Math.round((tempCelsius * 9) / 5 + 32)}°F`;
    }
    return `${Math.round(tempCelsius)}°C`;
  }

  return (
    <div className="container">
      <Header
        unidade={unidade}
        onAlternarUnidade={() => setUnidade((u) => (u === 'C' ? 'F' : 'C'))}
        onVoltarInicio={handleVoltarInicio}
      />

      <main className="conteudo-principal">
        <SearchBar
          valorInput={cidadeInput}
          onChangeInput={setCidadeInput}
          onBuscar={handleSubmit}
          carregando={carregando}
          cidadeAtual={dados?.atual?.name}
          favoritos={favoritos}
          onAlternarFavorito={handleAlternarFavorito}
          onSelecionarFavorito={carregarClima}
          mostrarFavoritos={Boolean(dados)}
        />

        {erro && <p className="alerta-erro">{erro}</p>}

        {carregando && (
          <p className="aviso-loading">Buscando dados meteorológicos...</p>
        )}

        {!dados && !carregando && (
          <Lobby
            cidadesSugeridas={favoritos.length > 0 ? favoritos : FAVORITOS_INICIAIS}
            onSelecionarCidade={carregarClima}
          />
        )}

        {dados && !carregando && (
          <>
            <CurrentWeather atual={dados.atual} formatarTemp={formatarTemp} />
            <HourlyForecast porHora={dados.porHora} formatarTemp={formatarTemp} />
            <DailyForecast
              proximosDias={dados.proximosDias}
              formatarTemp={formatarTemp}
            />
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}