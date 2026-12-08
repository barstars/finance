function commissionValue(){
    let category = document.getElementById("category").value;
    let subcategory = document.getElementById("subcategory").value;
    let product_type = document.getElementById("product-type").value;

    return window.CATEGORY_JSON[category][subcategory][product_type];
}
function myExpensesValues(){
    return window.EXPENSES.getExpenses().map(e => parseFloat(e.getValue()) || 0);
}
function calculateProfit(){
    let cost_price = parseFloat(document.getElementById("cost_price").value) || 0; // Себестоимость
    let sale = parseFloat(document.getElementById("sale").value) || 0; // Продажа
    let commission = commissionValue(); // Комиссия Каспи
    let tax = parseFloat(document.getElementById("tax").value) || 0; // Налог
    let expense_values = myExpensesValues(); // Свой расходы

    let total_expenses = expense_values.reduce((acc, rec) => acc+rec,0);

    let price = sale - cost_price - ((sale*commission)/100) - ((sale*tax)/100) - total_expenses;
    document.getElementById("profit").value = price // Прибыль
}
function calculateSale(){
    let cost_price = parseFloat(document.getElementById("cost_price").value) || 0; // Себестоимость
    let profit = parseFloat(document.getElementById("profit").value) || 0; // Прибыль
    let commission = commissionValue(); // Комиссия Каспи
    let tax = parseFloat(document.getElementById("tax").value) || 0; // Налог
    let expense_values = myExpensesValues(); // Свой расходы

    let denominator = 1 - ((commission / 100) + (tax / 100));
    if (denominator <= 0) {
        alert("Ошибка: некорректные данные, итоговая цена не может быть рассчитана.");
        return;
    }
    let total_expenses = expense_values.reduce((acc, rec) => acc+rec,0);
    let price = (cost_price + profit + total_expenses) / denominator;

    document.getElementById("sale").value = price.toFixed(2); // Продажа
}