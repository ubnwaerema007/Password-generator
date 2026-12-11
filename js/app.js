const numInput = document.getElementById('numInput');
const generateBtn = document.getElementById('generateBtn');
const leftDisplay = document.getElementById('leftDisplay');
const rightDisplay = document.getElementById('rightDisplay');
const copyMsg = document.getElementById('copyMsg');

let strings = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

const generatePassword = (length) => {
  if (length < 6) {
    alert('Strong password length must be greater than 5');
    return;
  }

  let password1 = '';
  let password2 = '';

  for (let i = 0; i < length; i++) {
    let index1 = Math.floor(Math.random() * strings.length);
    let index2 = Math.floor(Math.random() * strings.length);

    password1 += strings[index1];
    password2 += strings[index2];
  }
  
  leftDisplay.textContent = password1;
  rightDisplay.textContent = password2; 
}

const copyPassword = async(display) => {
  await navigator.clipboard.writeText(display.textContent);
  
  copyMsg.textContent = 'Copied!';
  
  setTimeout(() => {
    copyMsg.textContent = 'Click to copy password!';
  }, 1000);
}

generateBtn.addEventListener('click', () => generatePassword(numInput.value));

leftDisplay.addEventListener('click', () => copyPassword(leftDisplay));

rightDisplay.addEventListener('click', () => copyPassword(rightDisplay));