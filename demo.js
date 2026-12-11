const button = document.querySelector('#scan');
button.addEventListener('click', () => {
  const scanned = button.textContent === 'Scan sample bill';
  document.querySelector('#result').textContent = scanned ? '₹525.00' : '₹ —';
  button.textContent = scanned ? 'Reset demo' : 'Scan sample bill';
  document.querySelector('.slip').classList.toggle('scanned', scanned);
});
