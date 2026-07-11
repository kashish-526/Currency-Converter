// api address
const API_URL = 'https://open.er-api.com/v6/latest/'

// convert btn
let convertBtn = document.getElementById('convert-btn')

// btn click pr ye chalgea
convertBtn.addEventListener('click', function() {

    // sabse pehle purani errors/results chhupao
    document.getElementById('result').setAttribute('hidden', '')
    document.getElementById('error').setAttribute('hidden', '')
    document.getElementById('amount').classList.remove('error-field')

    // input values
    let amount = document.getElementById('amount').value
    let fromCurrency = document.getElementById('from-currency').value
    let toCurrency = document.getElementById('to-currency').value

    // validation — amount khali hai ya zero se kam
    if (!amount || amount <= 0) {
        document.getElementById('amount').classList.add('error-field')
        document.getElementById('error-text').textContent = 'Please enter a valid amount'
        document.getElementById('error').removeAttribute('hidden')
        return
    }

    // analytics 
    console.log('[Analytics] User interacted with Currency Converter')

    // loading dikhao
    document.getElementById('loading').removeAttribute('hidden')

    // api call
    fetchRates(amount, fromCurrency, toCurrency)
})

// API se rates laane ka function
async function fetchRates(amount, from, to) {

    try {
        // fetch from currency rates
        let response = await fetch(API_URL + from)

        // check response
        if (!response.ok) {
            throw new Error('API error')
        }

        // JSON mein convert karo
        let data = await response.json()

        // to currency ki rate nikalo
        let rate = data.rates[to]

        // calculate
        let convertedAmount = amount * rate

        // loading chhupao
        document.getElementById('loading').setAttribute('hidden', '')

        // show result
        document.getElementById('result-text').textContent =
            amount + ' ' + from + ' = ' + convertedAmount.toFixed(2) + ' ' + to

        document.getElementById('result').removeAttribute('hidden')

    } catch (error) {

        // loading chhupao
        document.getElementById('loading').setAttribute('hidden', '')

        // error dikhao
        document.getElementById('error-text').textContent =
            'Service unavailable. Please check your connection.'

        document.getElementById('error').removeAttribute('hidden')

        console.log('error aaya:', error)
    }
}