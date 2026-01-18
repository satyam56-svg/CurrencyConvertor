// script.js - Complete Currency Converter (Production Ready)

const amountInput = document.querySelector('.amount input');
const fromSelect = document.querySelector('.from select');
const toSelect = document.querySelector('.to select');
const msgDiv = document.querySelector('.msg');
const btn = document.querySelector('button');
const swapIcon = document.querySelector('.fa-arrow-right-arrow-left');

function updateFlags() {
    const fromCountry = countryList[fromSelect.value.toLowerCase()];
    const toCountry = countryList[toSelect.value.toLowerCase()];
    document.querySelector('.from img').src = `https://flagsapi.com/${fromCountry}/flat/64.png`;
    document.querySelector('.to img').src = `https://flagsapi.com/${toCountry}/flat/64.png`;
}

// Swap currencies
swapIcon.addEventListener('click', () => {
    [fromSelect.value, toSelect.value] = [toSelect.value, fromSelect.value];
    updateFlags();
});

// Fetch real-time rates
async function fetchRates(base) {
    try {
        const response = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${base}.json`);
        const data = await response.json();
        return data[base];
    } catch (error) {
        msgDiv.textContent = 'Error fetching rates!';
        console.error(error);
    }
}

// Main conversion button
btn.addEventListener('click', async () => {
    // Loading state
    const originalText = btn.textContent;
    btn.textContent = 'Loading...';
    btn.disabled = true;
    
    const amount = parseFloat(amountInput.value);
    if (!amount || amount <= 0) {
        msgDiv.textContent = 'Enter valid amount';
        btn.textContent = originalText;
        btn.disabled = false;
        return;
    }

    const rates = await fetchRates(fromSelect.value.toLowerCase());
    if (!rates) {
        btn.textContent = originalText;
        btn.disabled = false;
        return;
    }

    const rate = rates[toSelect.value.toLowerCase()];
    const converted = (amount * rate).toFixed(2);

    // Perfect formatting
    msgDiv.textContent = `${amount} ${fromSelect.value} = ${converted} ${toSelect.value}`;

    // Reset button
    btn.textContent = originalText;
    btn.disabled = false;
});

// Real-time flag updates
fromSelect.addEventListener('change', updateFlags);
toSelect.addEventListener('change', updateFlags);

// Page load initialization
document.addEventListener('DOMContentLoaded', updateFlags);
