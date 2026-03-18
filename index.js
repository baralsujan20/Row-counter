
//document.getElementById("count-el").innerText = 10
let saveEL = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
console.log(countEl)


let count = 0
function increment() {
    count = count + 1
    countEl.innerText = count
    console.log(count)
} 

function save() {
    let countstr = count + " - "
    saveEL.textContent += countstr
    countEl.textContent = 0
    count = 0
}