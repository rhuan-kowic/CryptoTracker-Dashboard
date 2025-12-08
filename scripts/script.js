const tableBody = document.getElementById("crypto-table");
const loadingDiv = document.getElementById("loading");

const API_URL =
  "https://api.coingecko.com/api/v3/coins/markets?vs_currency=brl&order=market_cap_desc&per_page=10&page=1&sparkline=false";

const formatCurrency = (value) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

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

const renderTable = (coins) => {
  tableBody.innerHTML = "";

  coins.forEach((coin) => {
    const variationClass =
      coin.price_change_percentage_24h > 0 ? "positive" : "negative";
    const row = `
            <tr>
                <td>
                    <div class="coin-name">
                        <img src="${coin.image}" class="coin-img" alt="${
      coin.name
    }">
                        <span>${coin.name}</span>
                        <span style="color: #6b7280; font-size: 0.9em">(${coin.symbol.toUpperCase()})</span>
                    </div>
                </td>
                <td>${formatCurrency(coin.current_price)}</td>
                <td class="${variationClass}">
                    ${coin.price_change_percentage_24h.toFixed(2)}%
                </td>
                <td>${formatCurrency(coin.market_cap)}</td>
            </tr>
        `;
    tableBody.innerHTML += row;
  });
};

// Iniciar
fetchCryptoData();

setInterval(fetchCryptoData, 30000);
