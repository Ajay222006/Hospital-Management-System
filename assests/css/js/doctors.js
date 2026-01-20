doctors.forEach(d => {
    var li = document.createElement("li")
    li.innerText = d.name + " - " + d.dept
    document.getElementById("doctorsList").appendChild(li)
})
