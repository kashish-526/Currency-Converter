// API ka address
const API_URL = 'https://open.er-api.com/v6/latest/'

// convert button pakda
let convertBtn = document.getElementById('convert-btn')

// button click hone par ye chalega
convertBtn.addEventListener('click', function() {

    // sabse pehle purani errors/results chhupao
    document.getElementById('result').setAttribute('hidden', '')
    document.getElementById('error').setAttribute('hidden', '')
    document.getElementById('amount').classList.remove('error-field')

    // input values lo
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

    // analytics log
    console.log('[Analytics] User interacted with Currency Converter')

    // loading dikhao
    document.getElementById('loading').removeAttribute('hidden')

    // API call karo
    fetchRates(amount, fromCurrency, toCurrency)
})

// API se rates laane ka function
async function fetchRates(amount, from, to) {

    try {
        // fetch karo from currency ke rates
        let response = await fetch(API_URL + from)

        // response theek nahi aaya
        if (!response.ok) {
            throw new Error('API error')
        }

        // JSON mein convert karo
        let data = await response.json()

        // to currency ki rate nikalo
        let rate = data.rates[to]

        // calculate karo
        let convertedAmount = amount * rate

        // loading chhupao
        document.getElementById('loading').setAttribute('hidden', '')

        // result dikhao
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