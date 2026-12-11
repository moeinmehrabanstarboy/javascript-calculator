const display = document.querySelector('#display');
const history = document.querySelector('#history');
let expression = '0';
let justCalculated = false;
const render = () => { display.textContent = expression.replaceAll('*','×').replaceAll('/','÷'); };
function append(value) {
  if (justCalculated && /[0-9.]/.test(value)) expression = '0';
  justCalculated = false;
  if (/[+*/%\-]/.test(value)) {
    if (expression === '0' && value !== '-') return;
    if (/[+*/%\-]$/.test(expression)) expression = expression.slice(0,-1);
  }
  if (value === '.') {
    const current = expression.split(/[+*/%\-]/).at(-1);
    if (current.includes('.')) return;
  }
  expression = expression === '0' && /[0-9]/.test(value) ? value : expression + value;
  render();
}
function calculate() {
  const safe = expression.replace(/\s/g,'');
  if (!/^[0-9.+*/%\-]+$/.test(safe) || /[+*/%\-]$/.test(safe)) return;
  try {
    const result = Function(`"use strict"; return (${safe})`)();
    if (!Number.isFinite(result)) throw new Error('نتیجه نامعتبر');
    history.textContent = `${expression.replaceAll('*','×').replaceAll('/','÷')} =`;
    expression = String(Number(result.toPrecision(12)));
    justCalculated = true; render();
  } catch { expression = 'خطا'; render(); justCalculated = true; }
}
function clear(){expression='0';history.textContent='';justCalculated=false;render();}
document.querySelector('#keys').addEventListener('click', e => {
  const button = e.target.closest('button'); if (!button) return;
  if (button.dataset.action === 'clear') clear();
  else if (button.dataset.action === 'delete') { expression = expression.length > 1 ? expression.slice(0,-1) : '0'; justCalculated=false; render(); }
  else if (button.dataset.action === 'equals') calculate();
  else append(button.dataset.value);
});
document.addEventListener('keydown', e => {
  if (/^[0-9.+*/%\-]$/.test(e.key)) append(e.key);
  else if (e.key === 'Enter' || e.key === '=') { e.preventDefault(); calculate(); }
  else if (e.key === 'Backspace') { expression=expression.length>1?expression.slice(0,-1):'0';render(); }
  else if (e.key === 'Escape') clear();
});
