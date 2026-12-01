const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export async function buscarClimaCompleto(cidade) {
  if (!API_KEY) {
    throw new Error('Chave da API não encontrada. Configure VITE_OPENWEATHER_KEY no arquivo .env.');
  }

  const query = `q=${encodeURIComponent(cidade)}&appid=${API_KEY}&units=metric&lang=pt_br`;

  const [resAtual, resPrevisao] = await Promise.all([
    fetch(`${BASE_URL}/weather?${query}`),
    fetch(`${BASE_URL}/forecast?${query}`),
  ]);

  if (resAtual.status === 404) {
    throw new Error('Cidade não encontrada. Verifique o nome e tente novamente.');
  }

  if (resAtual.status === 401) {
    throw new Error('Chave da API inválida ou ainda em ativação na OpenWeather.');
  }

  if (!resAtual.ok || !resPrevisao.ok) {
    throw new Error('Erro ao consultar o serviço de clima. Tente novamente.');
  }

  const atual = await resAtual.json();
  const previsao = await resPrevisao.json();

  // Próximas 24h (8 blocos de 3 horas)
  const porHora = previsao.list.slice(0, 8).map((item) => ({
    hora: item.dt_txt.split(' ')[1].slice(0, 5),
    temp: Math.round(item.main.temp),
    icone: item.weather[0].icon,
    descricao: item.weather[0].description,
  }));

  // Agrupa os blocos de 3h por dia para calcular mínima e máxima reais
  const diasMap = {};
  previsao.list.forEach((item) => {
    const data = item.dt_txt.split(' ')[0];
    if (!diasMap[data]) {
      diasMap[data] = {
        data,
        min: item.main.temp_min,
        max: item.main.temp_max,
        icone: item.weather[0].icon,
        descricao: item.weather[0].description,
      };
    } else {
      diasMap[data].min = Math.min(diasMap[data].min, item.main.temp_min);
      diasMap[data].max = Math.max(diasMap[data].max, item.main.temp_max);
      if (item.dt_txt.includes('12:00:00')) {
        diasMap[data].icone = item.weather[0].icon;
        diasMap[data].descricao = item.weather[0].description;
      }
    }
  });

  const proximosDias = Object.values(diasMap)
    .slice(0, 5)
    .map((dia) => ({
      ...dia,
      min: Math.round(dia.min),
      max: Math.round(dia.max),
      diaSemana: new Date(`${dia.data}T12:00:00`).toLocaleDateString('pt-BR', {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
      }),
    }));

  return { atual, porHora, proximosDias };
}