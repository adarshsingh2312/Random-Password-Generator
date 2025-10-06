let upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerCase = "abcdefghijklmnopqrstuvwxyz";
let numbers = "1234567890";
let symbols = "!@#$%^&*():;.,/=-+";
let length = 4;
let password = document.querySelector('#password');
function generate(){
    length = document.querySelector('#length').value;
    if(length===''){
        alert('Select the length of password');
        return;
    }
    let allChars = upperCase + lowerCase + numbers + symbols;
    let p = 
        upperCase.charAt(Math.floor(Math.random()*upperCase.length)) +
        lowerCase.charAt(Math.floor(Math.random()*lowerCase.length)) +
        numbers.charAt(Math.floor(Math.random()*numbers.length)) +
        symbols.charAt(Math.floor(Math.random()*symbols.length));
    while(p.length < length) {
        p += allChars.charAt(Math.floor(Math.random()*allChars.length));
    }
    p = p.split('').sort(() => Math.random() - 0.5).join('');
    password.value = p.slice(0, length);
}
let copy = document.querySelector('#copy');
let copyBtn = document.querySelector('#copyBtn');
copy.addEventListener('click',async ()=>{
    if(password.value===''){
        alert('Please generate a password first');
        return;
    }
    await navigator.clipboard.writeText(password.value);
    alert('Password copied');
});