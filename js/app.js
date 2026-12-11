const numInput = document.getElementById('numInput');
const generateBtn = document.getElementById('generateBtn');
const leftDisplay = document.getElementById('leftDisplay');
const rightDisplay = document.getElementById('rightDisplay');
const copyMsg = document.getElementById('copyMsg');

let stringsCharacter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789~`!$%^&*()_-+={[}],|:;<>./?@#';

const generatePassword = (length) => {
  if (!Number.isInteger(length) || length < 6) {
    alert('Strong password length must be greater than 5');
    return;
  }

  let password1 = '';
  let password2 = '';

  for (let i = 0; i < length; i++) {
    let index1 = Math.floor(Math.random() * stringsCharacter.length);
    let index2 = Math.floor(Math.random() * stringsCharacter.length);

    password1 += stringsCharacter[index1];
    password2 += stringsCharacter[index2];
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

generateBtn.addEventListener('click', () => generatePassword(Number(numInput.value)));

leftDisplay.addEventListener('click', () => copyPassword(leftDisplay));

rightDisplay.addEventListener('click', () => copyPassword(rightDisplay));