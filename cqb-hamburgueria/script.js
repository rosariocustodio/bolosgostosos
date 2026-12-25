// Seletor de smash: troca a foto, o nome e o preço
const smash = [['Smash', '10,00 €'], ['Smash Duplo', '11,00 €'], ['Smash Triplo', '12,00 €']];
const fotos = document.querySelectorAll('.shot img');
function mostrar(i) {
  fotos.forEach((f, n) => f.classList.toggle('on', n === i));
  document.getElementById('nome').textContent = smash[i][0];
  document.getElementById('preco').textContent = smash[i][1];
}
document.querySelectorAll('.pick input').forEach(r => r.addEventListener('change', () => mostrar(+r.value)));
const escolhido = document.querySelector('.pick input:checked');
if (escolhido) mostrar(+escolhido.value);

// Aberto ou fechado, pela hora de Lisboa. Fecha às 23h, e à meia-noite na sexta e no sábado.
const partes = Object.fromEntries(new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Lisbon', weekday: 'short', hour: '2-digit', hourCycle: 'h23'
}).formatToParts(new Date()).map(p => [p.type, p.value]));
const hora = +partes.hour;
const fecho = ['Fri', 'Sat'].includes(partes.weekday) ? 24 : 23;
const estado = document.getElementById('estado');
estado.textContent = hora >= 12 && hora < fecho
  ? `Aberto agora, até às ${fecho === 24 ? '00h00' : '23h00'}`
  : 'Fechado agora. Abre às 12h00';
estado.hidden = false;
