export default function Footer() {
  return (
    <footer className="app-footer">
      <p>
        Dados meteorológicos fornecidos por{' '}
        <a
          href="https://openweathermap.org/"
          target="_blank"
          rel="noreferrer"
        >
          OpenWeather API
        </a>
      </p>
      <p>Desenvolvido em React + Vite</p>
    </footer>
  );
}