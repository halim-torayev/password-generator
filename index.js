const characters = [
  "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
  "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
  "0","1","2","3","4","5","6","7","8","9",
  "~","`","!","@","#","$","%","^","&","*","(",")",
  "_","-","+","=",
  "{","[","}","]",
  "|",":",";","<",">",".","?","/"
];

let password1El = document.getElementById("passwordCard1")
let password2El = document.getElementById("passwordCard2")

function start() {
    password1El.textContent = generatePassword()
    password2El.textContent = generatePassword()
}

function generatePassword() {
    let length = 15
    let n = characters.length
    let temp = ""
    let temp1 = ""
    for(let i = 0; i < length; i++){
        temp += characters[Math.floor(Math.random() * n)]
        temp1 += characters[Math.floor(Math.random() * n)]
    }
    password1El.textContent = temp
    password2El.textContent = temp1

}

