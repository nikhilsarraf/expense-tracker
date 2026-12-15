let balanceAmount =document.querySelector("#balanceAmount");
let incomeAmount =document.querySelector("#incomeAmount");
let expenseAmount =document.querySelector("#expenseAmount");
let title = document.querySelector("#title");
let amount = document.querySelector("#amount");
let  transactionForm= document.querySelector("#transactionForm");
let type = document.querySelector("#type");
let category = document.querySelector("#category");
let date = document.querySelector("#date");
let note = document.querySelector("#note");
let transactionList = document.querySelector("#transactionList");
let searchInput = document.querySelector("#searchInput");
let filterType = document.querySelector("#filterType");

let balAmt = 0;
let incAmt = 0;
let expAmt = 0;

balanceAmount.textContent=balAmt ;
incomeAmount.textContent = incAmt;
expenseAmount.textContent = expAmt;

let transactionsArr = JSON.parse(localStorage.getItem("transactions")) || [];
let editIndex = -1;
let editRow = null;

    for(let newtraObj of transactionsArr) {

   displaytext(newtraObj);

countBalance (newtraObj);

    }
    balanceAmount.textContent = balAmt;
incomeAmount.textContent = incAmt;
expenseAmount.textContent = expAmt;


transactionForm.addEventListener("submit", function(event) {
event.preventDefault();

if (validateForm() === false) {
    return;
}

let fromallValue = {
    fromTitle : title.value,
    fromAmount : Number(amount.value),
    fromType : type.value,
    fromCategory : category.value,
    fromDate : date.value,
    fromNote : note.value 
} ;
let oldValue = null;

if (editIndex !== -1) {
oldValue = { ...transactionsArr[editIndex] };
}

if (editIndex === -1) {
    transactionsArr.push(fromallValue);
} else {
   Object.assign(transactionsArr[editIndex], fromallValue);
}

if (editIndex === -1) {

 displaytext(fromallValue);

} else {
    editRow.cells[0].textContent = fromallValue.fromDate;
    editRow.cells[1].textContent = fromallValue.fromTitle;
    editRow.cells[2].textContent = fromallValue.fromCategory;
    editRow.cells[3].textContent = fromallValue.fromType;
    editRow.cells[4].textContent = fromallValue.fromAmount;
}

saveTransactions();

if (oldValue !== null) {
    if (oldValue.fromType === "income") {
        balAmt -= oldValue.fromAmount;
        incAmt -= oldValue.fromAmount;
    } else {
        balAmt += oldValue.fromAmount;
        expAmt -= oldValue.fromAmount;
    }
}

countBalance (fromallValue);

balanceAmount.textContent = balAmt;
incomeAmount.textContent = incAmt;
expenseAmount.textContent = expAmt;

transactionForm.reset();
editIndex = -1;
editRow = null;
filterTransactions();
});

function saveTransactions() {
    localStorage.setItem("transactions", JSON.stringify(transactionsArr));
}

function deleteTransaction(transactionsDelete,fromallValue, row) {

    transactionsDelete.addEventListener("click", function() {

        if (fromallValue.fromType === "income") {
            balAmt -= fromallValue.fromAmount;
            incAmt -= fromallValue.fromAmount;
        } else {
            balAmt += fromallValue.fromAmount;
            expAmt -= fromallValue.fromAmount;
        }

        balanceAmount.textContent = balAmt;
        incomeAmount.textContent = incAmt;
        expenseAmount.textContent = expAmt;

        row.remove();

        let index = transactionsArr.findIndex(function(item) {
            return item === fromallValue;
        });

        transactionsArr.splice(index, 1);
       if (editIndex === index) {
    editIndex = -1;
    editRow = null;
    transactionForm.reset();

} else if (index < editIndex) {
    editIndex--;
}
        saveTransactions();
        filterTransactions();
    });
}

function editTransaction(transactionsEdit,fromallValue,row){
    transactionsEdit.addEventListener("click", function() {
    title.value = fromallValue.fromTitle;
    amount.value = fromallValue.fromAmount;
    type.value = fromallValue.fromType;
    category.value = fromallValue.fromCategory;
    date.value = fromallValue.fromDate;
    note.value = fromallValue.fromNote;

    editIndex = transactionsArr.findIndex(function(item) {
    return item === fromallValue;
    });
editRow = row;
});
}

function displaytext(fromallValue ){

    let row = document.createElement("tr");
let transactionsDate =document.createElement("td");
let transactionsTitle =document.createElement("td");
let transactionsCategory =document.createElement("td");
let transactionsType =document.createElement("td");
let transactionsAmount =document.createElement("td");
let transactionsDelete = document.createElement("button");
let transactionsEdit = document.createElement("button");

transactionsTitle.textContent = fromallValue.fromTitle ;
transactionsDate.textContent = fromallValue.fromDate ;
transactionsCategory.textContent = fromallValue.fromCategory ;
transactionsType.textContent = fromallValue.fromType ;
transactionsAmount.textContent = fromallValue.fromAmount ;
transactionsDelete.textContent = "DELETE";
transactionsEdit.textContent = "EDIT";

let actionCell = document.createElement("td");

actionCell.appendChild(transactionsDelete);
actionCell.appendChild(transactionsEdit);

transactionsDelete.classList.add("action");
transactionsEdit.classList.add("action");

row.appendChild(transactionsDate);
row.appendChild(transactionsTitle);
row.appendChild(transactionsCategory);
row.appendChild(transactionsType);
row.appendChild(transactionsAmount);
row.appendChild(actionCell);
transactionList.appendChild(row);



deleteTransaction(transactionsDelete,fromallValue, row);

editTransaction(transactionsEdit,fromallValue,row);

}

function countBalance (newtraObj){
       if (newtraObj.fromType === "income") {
    balAmt += newtraObj.fromAmount;
    incAmt += newtraObj.fromAmount;
} else {
    balAmt -= newtraObj.fromAmount;
    expAmt += newtraObj.fromAmount;
}
}

function validateForm() {
    if (
        title.value.trim() === "" ||
        category.value.trim() === "" ||
        amount.value === "" ||
        Number(amount.value) <= 0 ||
        date.value === ""
    ) {
        alert("Please fill all required fields correctly");
        return false;
    }

    return true;
}

searchInput.addEventListener("input", filterTransactions);

filterType.addEventListener("change", filterTransactions);

function filterTransactions() {

    let searchValue = searchInput.value.toLowerCase();
    let selectedType = filterType.value;

    let filteredArr = transactionsArr.filter(function(item) {

       let matchTitle = item.fromTitle.toLowerCase().includes(searchValue);

let matchCategory = item.fromCategory.toLowerCase().includes(searchValue);

        let matchType = selectedType === "all" || item.fromType === selectedType;

        return (matchTitle || matchCategory) && matchType;
    });

    transactionList.innerHTML = "";

    for (let item of filteredArr) {
        displaytext(item);
    }
}