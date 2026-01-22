const display = document.getElementById('displayText');
const input = document.getElementById('inputText');

function editText() {
    display.style.display = 'none';
    input.style.display = 'block';
    input.focus();
    input.select();
}

function saveText() {
    display.textContent = input.value || 'Untitled';
    input.style.display = 'none';
    display.style.display = 'block';
}

input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        saveText();
    }
});

input.addEventListener('blur', saveText);