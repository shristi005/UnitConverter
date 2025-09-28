const inputValue = document.getElementById('inputValue')
const convertBtn = document.getElementById('convertBtn')
const length = document.getElementById('lengthOutput')
const volume = document.getElementById('volumeOutput')
const mass = document.getElementById('massOutput')

//1meter=3.28084feet
//1feet=0.3048meter
//1liter=0.264172gallons
//1gallons=3.78541liters
//1kilograms=2.20462pounds
//1pounds=0.453592kilograms

function convert() {
    let convertValue = Number(inputValue.value)
    let meterToFeet = convertValue * 3.28084
    let feetToMeter = convertValue * 0.3048
    let literToGallons = convertValue * 0.264172
    let gallonsToLiters = convertValue * 3.78541
    let kilogramsToPounds = convertValue * 2.20462
    let poundsToKilograms = convertValue * 0.453592

    if (convertValue === '') {
        alert("Please enter a value to convert")
    }
    length.innerHTML = `<p>${convertValue} meters = ${meterToFeet} feet | ${convertValue} feet = ${feetToMeter} meters</p>`
    volume.innerHTML = `<p>${convertValue} liters = ${literToGallons} gallons | ${convertValue} gallons = ${gallonsToLiters} liters</p>`
    mass.innerHTML = `<p>${convertValue} kilograms = ${kilogramsToPounds} pounds | ${convertValue} pond = ${poundsToKilograms} kilograms</p>`
}