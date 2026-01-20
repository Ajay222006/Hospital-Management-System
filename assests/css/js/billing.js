bills.forEach(b => {
    var li = document.createElement("li")
    li.innerText = b.patient + " : ₹" + b.amount
    document.getElementById("billingList").appendChild(li)
})
