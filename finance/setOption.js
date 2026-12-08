function CategorySet(){
    let category = document.getElementById("category");
    let subcategory = document.getElementById("subcategory");
    let product_type = document.getElementById("product-type");
    setOption(category,Object.keys(window.CATEGORY_JSON));
    subCategorySet();
}
function subCategorySet(){
    let subcategory = document.getElementById("subcategory");
    let category = document.getElementById("category").value;
    setOption(subcategory, Object.keys(window.CATEGORY_JSON[category]));
    productType();
}
function productType(){
    let subcategory = document.getElementById("subcategory").value;
    let category = document.getElementById("category").value;
    let product_type = document.getElementById("product-type");
    let gen = window.CATEGORY_JSON[category][subcategory];
    
    let arr = [];
    for(let prod in gen){
        arr.push([prod,`${prod} - ${(gen[prod])}%`])
    };
    setOptionProductType(product_type, arr);
    calculateProfit();
}
function setOption(select, value_text){
    // Clear old options from select
    select.innerHTML = "";
    for (var i = 0; i < value_text.length; i++){
        let option = document.createElement("option");
        option.value = value_text[i];
        option.text = value_text[i];
        select.appendChild(option);
    }
}
function setOptionProductType(select, value_text){
    // Clear old options from select
    select.innerHTML = "";
    value_text.forEach(el => {
        let option = document.createElement("option");
        option.value = el[0];
        option.text = el[1];
        select.appendChild(option);
    })
}