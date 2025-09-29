//document.getElementById("count-el").innerText = 5

//let firstBatch = 5
//let secondBatch = 7

//let count = firstBatch + secondBatch

//let count = 0

//count = count + 1 //5+1=6

//console.log(count)
//let countEl = document.getElementById("count-el")

//console.log(countEl)
let saveEl = document.getElementById("save-el")
let countEl = document.getElementById("count-el")
let count = 0

console

function increment() {
    console.log("The button was clicked")
    count += 1
    countEl.textContent = count

}

function save() {
    let countStr = count + " - "
    saveEl.textContent += countStr
    countEl.textContent = 0
    count = 0
}