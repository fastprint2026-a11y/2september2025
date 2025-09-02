async function fetchData() {
  try {
    let res = await fetch("https://data-api.binance.vision/api/v3/ticker/24hr");
    let data = await res.json();
    let usdtPairs = data.filter(d => d.symbol.endsWith("USDT"));
    usdtPairs.sort((a,b) => parseFloat(b.quoteVolume) - parseFloat(a.quoteVolume));
    let topN = parseInt(document.getElementById("topN").value);
    usdtPairs = usdtPairs.slice(0, topN);

    // Pastikan BTCUSDT di paling atas
    let btc = usdtPairs.find(d => d.symbol === "BTCUSDT");
    usdtPairs = usdtPairs.filter(d => d.symbol !== "BTCUSDT");
    if(btc) usdtPairs.unshift(btc);

    let tbody = document.querySelector("#hasil tbody");
    tbody.innerHTML = "";
    usdtPairs.forEach(pair => {
      let tr = document.createElement("tr");
      let symbolTd = document.createElement("td");
      symbolTd.innerHTML = pair.symbol + 
        ` <a class='tradingview-btn' target='_blank' href='https://www.tradingview.com/chart/?symbol=BINANCE:${pair.symbol}'>TradingView</a>`;
      tr.appendChild(symbolTd);

      tr.innerHTML += `<td>${parseFloat(pair.lastPrice).toFixed(4)}</td>
                       <td>Netral</td>
                       <td>-</td>
                       <td>-</td>
                       <td><button>Detail</button></td>`;
      tbody.appendChild(tr);
    });
  } catch(e) {
    console.error(e);
  }
}

document.getElementById("startBtn").addEventListener("click", fetchData);
