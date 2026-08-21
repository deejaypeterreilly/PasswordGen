let passwordOne = document.getElementById("generatedPassOne")
let passwordTwo = document.getElementById("generatedPassTwo")

let passwordListEl = document.getElementById("btn-section")

let displayedPasswords = [passwordOne, passwordTwo]


let copiedEl = document.getElementById("copied-el")



function generateRandomChar(){
    let randChar = Math.floor(Math.random() * (125 - 33) + 33)
    return(String.fromCharCode(randChar))
}

function generateRandomLength(){
    let randLen = Math.floor(Math.random() * (20 - 8) + 8)
    return randLen
}

function generatePass(){
    let pass = ""
    for (let i = 0; i < generateRandomLength(); i++){
        pass += generateRandomChar()
    }
    return pass
}

function displayPass(){
    for (let i = 0; i < displayedPasswords.length; i++){
        displayedPasswords[i].textContent = generatePass()
    }
}

function copyTextOne(){
    navigator.clipboard.writeText(displayedPasswords[0].textContent);
    copiedEl.style.opacity = 1
    setTimeout(hideCopied, 300)
}

function copyTextTwo(){
    navigator.clipboard.writeText(displayedPasswords[1].textContent);
    copiedEl.style.opacity = 1
    setTimeout(hideCopied, 300)
}

function hideCopied(){
    copiedEl.style.opacity = 0
}