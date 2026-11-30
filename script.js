const conversionSelector = document.querySelector(".select-convert")
const convertedSelector = document.querySelector(".select-converted")
const converterButton = document.querySelector(".convert-button")


async function valueConverter() {

    const inputValue = document.querySelector(".input-currency").value
    const conversionImage = document.querySelector(".image-flag-convert")
    const conversionParagraph = document.querySelector(".currency-convert")
    const conversionValue = document.querySelector(".convert-currency-value")
    const convertedImage = document.querySelector(".image-flag-converted")
    const convertedParagraph = document.querySelector(".currency-converted")
    const convertedValue = document.querySelector(".converted-currency-value")

    // async await
    const data = await fetch("https://economia.awesomeapi.com.br/last/USD-BRL,EUR-BRL,BTC-BRL").then(response => {
        return response.json()
    })

    const dollarRate = data.USDBRL.high
    const euroRate = data.EURBRL.high
    const bitcoinRate = data.BTCBRL.high

    if (conversionSelector.value == "conversion-real") {

        if (convertedSelector.value == "real") {

            const convertedResult = inputValue / 1

            convertedImage.src = "./assets/real.svg"
            convertedParagraph.innerHTML = "Real"
            convertedValue.innerHTML = new Intl.NumberFormat("ept-BR", {
                style: "currency",
                currency: "BRL"
            }).format(convertedResult)

        }
        
        if (convertedSelector.value == "dolar") {

            const convertedResult = inputValue / dollarRate

            convertedImage.src = "./assets/dolar.svg"
            convertedParagraph.innerHTML = "Dólar"
            convertedValue.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD"
            }).format(convertedResult)

        }

        if (convertedSelector.value == "euro") {

            const convertedResult = inputValue / euroRate

            convertedImage.src = "./assets/euro.svg"
            convertedParagraph.innerHTML = "Euro"
            convertedValue.innerHTML = new Intl.NumberFormat("de-DE", {
                style: "currency",
                currency: "EUR"
            }).format(convertedResult)

        }

        if (convertedSelector.value == "bitcoin") {

            const convertedResult = inputValue / bitcoinRate

            convertedImage.src = "./assets/bitcoin.svg"
            convertedParagraph.innerHTML = "Bitcoin"
            convertedValue.innerHTML = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "BTC"
            }).format(convertedResult)

        }

        conversionImage.src = "./assets/real.svg"
        conversionParagraph.innerHTML = "Real"
        conversionValue.innerHTML = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL"
        }).format(inputValue)
    }
}

converterButton.addEventListener("click", valueConverter)