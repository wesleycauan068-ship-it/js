const USD = 4.87;
const EUR = 5.82;
const GBP = 6.08;

const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

amount.addEventListener("input", () => {
  const hasCaractereRegex = /\D+/g;

  amount.value = amount.value.replace(hasCaractereRegex, "");
});

form.onsubmit = (event) => {
  event.preventDefault();

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, USD, "US$");
      break;
    case "EUR":
      convertCurrency(amount.value, EUR, "€");
      break;
    case "GBP":
      convertCurrency(amount.value, GBP, "£ ");
      break;
  }

  console.log(currency.value);
};

function convertCurrency(amount, price, symbol) {
  try {
    description.textContent = `${symbol} 1 = ${convertCurrencyBRL(price)}`;

    let total = amount * price;

    if (isNaN(total)) {
      return;
      alert("Por favor, digite o valor corretamente");
    }

    total = convertCurrencyBRL(total).replace("R$", "");

    result.textContent = total;

    footer.classList.add("show-result");
  } catch (error) {
    footer.classList.remove("show-result");
    console.log(error);
    alert("Não foi possível.Tente novamente mais tarde");
  }
}

function convertCurrencyBRL(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
