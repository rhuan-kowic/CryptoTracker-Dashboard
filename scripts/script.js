import { renderTable } from "./table.js";

const loadingDiv = document.getElementById("loading");

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=brl&order=market_cap_desc&per_page=10&page=1&sparkline=false";

const fetchCryptoData = async () => {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();
    loadingDiv.style.display = "none";

    renderTable(data);
  } catch (error) {
    console.error("Erro ao buscar dados:", error);
    loadingDiv.innerText = "Erro ao carregar dados. Tente novamente.";
  }
};

// Iniciar
fetchCryptoData();

setInterval(fetchCryptoData, 30000);
