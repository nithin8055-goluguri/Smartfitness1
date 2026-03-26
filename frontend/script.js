let API = "http://localhost:5000/api"

async function login() {

let name = document.getElementById("name").value
let height = document.getElementById("height").value
let weight = document.getElementById("weight").value

if(!name || !height || !weight){
alert("Fill all fields")
return
}

let res = await fetch(API + "/login", {
method: "POST",
headers: { "Content-Type": "application/json" },
body: JSON.stringify({ name, height, weight })
})

let data = await res.json()

localStorage.setItem("name", data.name)
localStorage.setItem("height", data.height)
localStorage.setItem("weight", data.weight)

window.location = "dashboard.html"
}

function loadDashboard() {

let name = localStorage.getItem("name")
let height = localStorage.getItem("height")
let weight = localStorage.getItem("weight")

if(!name){
window.location = "login.html"
return
}

height = height / 100

let bmi = (weight / (height * height)).toFixed(2)
let calories = weight * 30

document.getElementById("name").innerText = name
document.getElementById("bmi").innerText = bmi
document.getElementById("calories").innerText = calories + " kcal"
document.getElementById("gain").innerText = (calories + 400) + " kcal"
document.getElementById("loss").innerText = (calories - 400) + " kcal"
}

function loadProfile() {

let name = localStorage.getItem("name")
let height = localStorage.getItem("height")
let weight = localStorage.getItem("weight")

let bmi = (weight / ((height/100)*(height/100))).toFixed(2)

document.getElementById("pname").innerText = name
document.getElementById("pheight").innerText = height
document.getElementById("pweight").innerText = weight
document.getElementById("pbmi").innerText = bmi
}

function profile(){ window.location="profile.html" }
function dashboard(){ window.location="dashboard.html" }
function exercise(){ window.location="exercise.html" }
