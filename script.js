
const API_URL = "https://open.er-api.com/v6/latest/";

// Elements
const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("from-currency");
const toCurrency = document.getElementById("to-currency");

const convertBtn = document.getElementById("convert-btn");
const swapBtn = document.getElementById("swap-btn");
const clearBtn = document.getElementById("clear-btn");

const loading = document.getElementById("loading");
const resultBox = document.getElementById("result");
const errorBox = document.getElementById("error");

const guestAmount = document.getElementById("guest-amount");
const resultText = document.getElementById("result-text");
const exchangeRate = document.getElementById("exchange-rate");
const lastUpdated = document.getElementById("last-updated");
const errorText = document.getElementById("error-text");

// sanitize inp

function sanitizeInput(value) {

    return String(value)
        .replace(/[<>]/g, "")
        .trim();

}

// hide msg

function resetUI() {

    resultBox.hidden = true;
    errorBox.hidden = true;
    loading.hidden = true;

    amountInput.classList.remove("error-field");

}

// error

function showError(message) {

    loading.hidden = true;

    errorText.textContent = message;

    errorBox.hidden = false;

}

// swap currency

swapBtn.addEventListener("click", () => {

    const temp = fromCurrency.value;

    fromCurrency.value = toCurrency.value;

    toCurrency.value = temp;

});

// clear form

clearBtn.addEventListener("click", () => {

    amountInput.value = "";

    fromCurrency.selectedIndex = 0;

    toCurrency.selectedIndex = 0;

    resetUI();

});

// convert btn

convertBtn.addEventListener("click", () => {

    resetUI();

    let amount = sanitizeInput(amountInput.value);

    if (!amount || Number(amount) <= 0) {

        amountInput.classList.add("error-field");

        showError("Please enter a valid amount.");

        return;

    }

    console.log(
        "[Analytics] User interacted with Currency Converter"
    );

    // Loader show
    loading.hidden = false;

    fetchRates(
        Number(amount),
        fromCurrency.value,
        toCurrency.value
    );

});

// fetch api

async function fetchRates(amount, from, to) {

    try {

        const response = await fetch(API_URL + from);

        if (!response.ok) {

            throw new Error("API Error");

        }

        const data = await response.json();

        if (!data.rates || !data.rates[to]) {

            throw new Error("No exchange rate found.");

        }

        const rate = data.rates[to];

        const converted = amount * rate;

        loading.hidden = true;

        guestAmount.textContent =
            amount + " " + from;

        resultText.textContent =
            converted.toFixed(2) + " " + to;

        exchangeRate.textContent =
            "1 " + from + " = " +
            rate.toFixed(4) + " " + to;

        lastUpdated.textContent =
            new Date().toLocaleString();

        resultBox.hidden = false;

    }

    catch (error) {

        console.error(error);

        showError(
            "Service unavailable. Please check your internet connection and try again."
        );

    }

}