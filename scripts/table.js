import { formatCurrency } from "./utils.js";
const tableBody = document.getElementById("crypto-table");

export const renderTable = (coins) => {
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
