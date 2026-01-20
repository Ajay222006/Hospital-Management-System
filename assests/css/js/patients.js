patients.forEach(p => {
    var row = document.createElement("tr")
    row.innerHTML = "<td>" + p.name + "</td><td>" + p.age + "</td>"
    document.getElementById("patientsTable").appendChild(row)
})
