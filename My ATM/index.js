const acctNumInp = document.querySelector("#acct-num")
const acctPinInp = document.querySelector("#acct-pin")
const acctproceedBtn = document.querySelector("#proceed-btn")
const atmForm = document.querySelector("form")
const divOne = document.getElementById("div-1")
const divTwo = document.getElementById("div-2")

const accounts = [
    {
        firstName: "Oluwaseyi",
        surname: "Ojo",
        gender: "Female",
        accNum: 20952246,
        accPin: 1234,
        accBal: 6000,
        currency: "USD"
    },
    {
        firstName: "Taiwo",
        surname: "Daramola",
        gender: "Male",
        accNum: 12345001,
        accPin: 4000,
        accBal: 2000,
        currency: "USD"
    },
    {
        firstName: "Kenny",
        surname: "Ajayi",
        gender: "female",
        accNum: 25673796,
        accPin: 3130,
        accBal: 100,
        currency: "USD"
    },
    {
        firstName: "Sola",
        surname: "Kayode",
        gender: "male",
        accNum: 78900099,
        accPin: 3344,
        accBal: 2500,
        currency: "USD"
    },
    {
        firstName: "Dayo",
        surname: "Olufemi",
        gender: "male",
        accNum: 78900031,
        accPin: 7923,
        accBal: 5000,
        currency: "USD"
    }
]

let currentAcc = null

atmForm.addEventListener("click", (e) => {
    e.preventDefault()

    const enterAcct = Number(acctNumInp.value)
    const enterPin = Number(acctPinInp.value)

    const matchingAcct = accounts.find(
        (acc) => acc.accNum === enterAcct && acc.accPin === enterPin
    );

    if (matchingAcct) {
        currentAcc = matchingAcct;
        atmForm.style.display = "none";
        showMainMenu();
    } else {
        divOne.textContent = "❌ Invalid account number or pin";
        divTwo.textContent = "";
    }
});

function showMainMenu() {
    divOne.style.display = "block";
    divTwo.style.display = "none";

    divOne.innerHTML = `
        <p>Good afternoon ${currentAcc.gender === "Male" ? "Mr" : "Miss"}, what do you want to do today?</p> 
        <button id="buyAir">Buy Airtime</button>
        <button id="TransFund">Transfer Money</button>
        <button id="dtdata">Buy Data</button>
        <button id="lRequest">Loan Request</button>
        <button id="payBils">Pay Bills</button>
        <button id="logOut">Logout</button>
    `;

    document.getElementById("buyAir").addEventListener("click", showBuyAirtime);
    document.getElementById("TransFund").addEventListener("click", showTransfer);
    document.getElementById("dtdata").addEventListener("click", showBuyData);
    document.getElementById("lRequest").addEventListener("click", showLoanRequest);
    document.getElementById("payBils").addEventListener("click", showPayBills);
    document.getElementById("logOut").addEventListener("click", showLogout);
}

function createBackButton() {
    const btn = document.createElement("button")
    btn.textContent = "← Back"
    btn.style.marginTop = "10px"
    btn.addEventListener("click", showMainMenu)
    return btn
}

function showBuyAirtime() {
    divOne.style.display = "none";
    divTwo.style.display = "block";
    divTwo.innerHTML = `
        <p>Select network:</p>
        <select id="airtime-network">
            <option value="MTN">MTN</option>
            <option value="Airtel">Airtel</option>
            <option value="9mobile">9mobile</option>
            <option value="Glo">Glo</option>
        </select>
        <p>Enter amount to buy airtime:</p>
        <input type="number" id="airtime-amount" placeholder="Amount">
        <button id="confirm-airtime">Buy</button>
    `;
    divTwo.appendChild(createBackButton());

    document.getElementById("confirm-airtime").addEventListener("click", () => {
        const network = document.getElementById("airtime-network").value;
        const amt = Number(document.getElementById("airtime-amount").value);
        if (amt > 0 && amt <= currentAcc.accBal) {
            currentAcc.accBal -= amt;
            divTwo.innerHTML = `<p>✅ Bought $${amt} airtime on ${network}. New balance: $${currentAcc.accBal}</p>`;
        } else {
            divTwo.innerHTML = `<p>❌ Invalid amount or insufficient balance.</p>`;
        }
        divTwo.appendChild(createBackButton());
    });
}

function showBuyData() {
    divOne.style.display = "none";
    divTwo.style.display = "block";
    divTwo.innerHTML = `
        <p>Select network:</p>
        <select id="data-network">
            <option value="MTN">MTN</option>
            <option value="Airtel">Airtel</option>
            <option value="9mobile">9mobile</option>
            <option value="Glo">Glo</option>
        </select>
        <p>Enter amount to buy data:</p>
        <input type="number" id="data-amount" placeholder="Amount">
        <button id="confirm-data">Buy</button>
    `;
    divTwo.appendChild(createBackButton());

    document.getElementById("confirm-data").addEventListener("click", () => {
        const network = document.getElementById("data-network").value;
        const amt = Number(document.getElementById("data-amount").value);
        if (amt > 0 && amt <= currentAcc.accBal) {
            currentAcc.accBal -= amt;
            divTwo.innerHTML = `<p>✅ Bought $${amt} data on ${network}. New balance: $${currentAcc.accBal}</p>`;
        } else {
            divTwo.innerHTML = `<p>❌ Invalid amount or insufficient balance.</p>`;
        }
        divTwo.appendChild(createBackButton());
    });
}

function showTransfer() {
    divOne.style.display = "none";
    divTwo.style.display = "block";
    divTwo.innerHTML = `
        <p>Transfer to Account Number:</p>
        <input type="number" id="receiver-acct" placeholder="Recipient Account Number"><br>
        <p>Enter amount to transfer:</p>
        <input type="number" id="transfer-amount" placeholder="Amount">
        <button id="confirm-transfer">Transfer</button>
    `;
    divTwo.appendChild(createBackButton());

    document.getElementById("confirm-transfer").addEventListener("click", () => {
        const receiverNum = Number(document.getElementById("receiver-acct").value);
        const amount = Number(document.getElementById("transfer-amount").value);
        const receiverAcc = accounts.find(acc => acc.accNum === receiverNum);

        if (!receiverAcc) {
            divTwo.innerHTML = `<p>❌ Account not found.</p>`;
        } else if (amount <= 0 || amount > currentAcc.accBal) {
            divTwo.innerHTML = `<p>❌ Invalid amount or insufficient funds.</p>`;
        } else {
            currentAcc.accBal -= amount;
            receiverAcc.accBal += amount;
            divTwo.innerHTML = `<p>✅ Transferred $${amount} to ${receiverAcc.firstName} ${receiverAcc.surname}. Your new balance: $${currentAcc.accBal}</p>`;
        }

        divTwo.appendChild(createBackButton());
    });
}

function showLoanRequest() {
    divOne.style.display = "none";
    divTwo.style.display = "block";
    divTwo.innerHTML = `
        <p>Select loan purpose:</p>
        <select id="loan-purpose">
            <option value="Business">Business</option>
            <option value="School">School</option>
            <option value="Personal">Personal</option>
            <option value="Medical">Medical</option>
        </select>
        <p>Enter loan amount (Max: $10,000):</p>
        <input type="number" id="loan-amount" placeholder="Amount">
        <button id="confirm-loan">Request Loan</button>
    `;
    divTwo.appendChild(createBackButton());

    document.getElementById("confirm-loan").addEventListener("click", () => {
        const loanAmt = Number(document.getElementById("loan-amount").value);
        const purpose = document.getElementById("loan-purpose").value;

        if (loanAmt > 0 && loanAmt <= 10000) {
            currentAcc.accBal += loanAmt;
            divTwo.innerHTML = `<p>✅ Loan of $${loanAmt} for ${purpose} approved. New balance: $${currentAcc.accBal}</p>`;
        } else {
            divTwo.innerHTML = `<p>❌ Loan amount must be between $1 and $10,000.</p>`;
        }
        divTwo.appendChild(createBackButton());
    });
}

function showPayBills() {
    divOne.style.display = "none";
    divTwo.style.display = "block";
    divTwo.innerHTML = `
        <p>Select bill type:</p>
        <select id="bill-type">
            <option value="Electricity">Electricity</option>
            <option value="Cable TV">Cable TV</option>
            <option value="Internet">Internet</option>
            <option value="Water">Water</option>
        </select>
        <p>Enter bill amount:</p>
        <input type="number" id="bill-amount" placeholder="Amount">
        <button id="confirm-bill">Pay</button>
    `;
    divTwo.appendChild(createBackButton());

    document.getElementById("confirm-bill").addEventListener("click", () => {
        const billType = document.getElementById("bill-type").value;
        const billAmt = Number(document.getElementById("bill-amount").value);
        if (billAmt > 0 && billAmt <= currentAcc.accBal) {
            currentAcc.accBal -= billAmt;
            divTwo.innerHTML = `<p>✅ Paid ${billType} bill of $${billAmt}. New balance: $${currentAcc.accBal}</p>`;
        } else {
            divTwo.innerHTML = `<p>❌ Invalid amount or insufficient funds.</p>`;
        }
        divTwo.appendChild(createBackButton());
    });
}

function showLogout() {
    currentAcc = null;
    acctNumInp.value = "";
    acctPinInp.value = "";
    atmForm.style.display = "block";
    divOne.style.display = "block";
    divTwo.style.display = "none";
    divOne.innerHTML = `<p>👋 You have been logged out. Please login again.</p>`;
}


   





  



























