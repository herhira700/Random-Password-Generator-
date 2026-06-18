const passwordinput = document.getElementById("passwordinput");
const lenght = 12;

const UpperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LowerCase = "abcdefghijklmnopqrstuvwxyz";
const Symboles = "!@#$%^&*()-_=+[]{};:,<.>/?`~";
const Number = "0123456789";

const chars = UpperCase + LowerCase + Symboles + Number;

function generate() {
    let password = "";
    password += UpperCase[Math.floor(Math.random() * UpperCase.length)];
    password += LowerCase[Math.floor(Math.random() * LowerCase.length)];
    password += Symboles[Math.floor(Math.random() *  Symboles.length)];
    password += Number[Math.floor(Math.random() * Number.length)];

    while(length > password.length) {
    password += chars[Math.floor(Math.random() * chars.length)];
    }
    passwordinput.value = password;
}

function copyPassword() {
    passwordinput.select();
    document.execCommand("copy");
}