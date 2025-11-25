const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const resultBox = document.getElementById("result");
const button = document.getElementById("convertBtn");

// Load currency list
async function loadCurrencies() {
    try {
        const res = await fetch("https://api.exchangerate-api.com/v4/latest/USD");
        const data = await res.json();

        const currencies = Object.keys(data.rates);

        currencies.forEach(currency => {
            fromCurrency.innerHTML += `<option value="${currency}">${currency}</option>`;
            toCurrency.innerHTML += `<option value="${currency}">${currency}</option>`;
        });

    } catch (error) {
        resultBox.innerText = "Error: Unable to fetch rates. Check your internet.";
    }
}

// Call on page load
loadCurrencies();


// Convert function
async function convert() {
    let amount = document.getElementById("amount").value;

    // Validation
    if (!amount || isNaN(amount) || amount <= 0) {
        resultBox.innerText = "Enter a valid amount above 0.";
        return;
    }

    let from = fromCurrency.value;
    let to = toCurrency.value;

    // Disable button during conversion
    button.disabled = true;
    button.innerText = "Converting...";

    try {
        const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
        const data = await res.json();

        const rate = data.rates[to];
        let result = amount * rate;

        resultBox.innerText = `${amount} ${from} = ${result.toLocaleString()} ${to}`;
    } catch (err) {
        resultBox.innerText = "Error fetching conversion rate.";
    }

    // Re-enable button
    button.disabled = false;
    button.innerText = "Convert";
}

// Add event listener
button.addEventListener("click", convert);
