const USD = 5.21;
const EUR = 6.19;
const GBP = 7.10;

const amount = document.querySelector('input#amount');
const currency = document.querySelector('select#currency');
const form = document.querySelector('form');
const button = document.querySelector('button');

const footer = document.querySelector('footer');
const description = document.querySelector('span#description');
const result = document.querySelector('h1#result');

amount.addEventListener("input", () => {
    const regexpTest = /\D+/g;
    amount.value = amount.value.replace(regexpTest, "");
})

form.onsubmit = (e) => {
    e.preventDefault();

    let coin = 0;
    
    switch(currency.value){
        case 'USD':
            convertCurrency(amount.value, USD, "US$");
            break;
        case 'EUR':
            convertCurrency(amount.value, EUR, "€");
            break;
        case 'GBP':
            convertCurrency(amount.value, GBP, "£");
            break;
    }
}

function convertCurrency(amount, price, symbol){
    try{
        const total = Number(amount) * price;

        description.innerText = `${symbol} 1 = ${formatCurrencyBRL(price)}`;
        result.innerText = `${total.toFixed(2).replace(".", ",")} Reais`;

        footer.classList.add('show-result');
    } catch (error){
        console.error(error);
        footer.classList.remove('show-result');
        alert("Conversão falhou, tente novamente mais tarde.");
    }
}

function formatCurrencyBRL(value){
    return Number(value).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });
}