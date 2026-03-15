const currencyfirstEl = document.getElementById("currency-first");

const enterFirst = document.getElementById("enter-first");

const currencysecondEl = document.getElementById("currency-second");

const entersecond = document.getElementById("enter-second");

const exchangeRate = document.getElementById("exchange-rate");

updaterate()


function updaterate() {

    fetch(`https://v6.exchangerate-api.com/v6/79b25e7dab7924a6e1d9e78f/latest/${currencyfirstEl.value}`)
        .then((res) => res.json())
        .then((data) => {
            const rate = data.conversion_rates[currencysecondEl.value];
            console.log(rate);

            exchangeRate.innerText = `1${currencyfirstEl.value}=${rate + "" + currencysecondEl.value}`

            entersecond.value = (enterFirst.value * rate).toFixed(2)
        })
}


currencyfirstEl.addEventListener("change", updaterate)
currencysecondEl.addEventListener("change", updaterate)
enterFirst.addEventListener("input", updaterate)
entersecond.addEventListener("input", updaterate)