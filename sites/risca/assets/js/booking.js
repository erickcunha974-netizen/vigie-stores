// Agendamento: valida o formulário e monta a mensagem que segue pelo WhatsApp.
// Não existe backend: o pedido só é enviado quando o cliente toca em "Abrir no WhatsApp".

import { bookingSlots } from './hours.js';

const $ = (sel, root = document) => root.querySelector(sel);

function fillSlots(select, config) {
  const slots = bookingSlots(config);
  const groups = new Map();
  for (const s of slots) {
    if (!groups.has(s.group)) {
      const g = document.createElement('optgroup');
      g.label = s.group;
      groups.set(s.group, g);
      select.append(g);
    }
    const o = document.createElement('option');
    o.value = s.value;
    o.textContent = s.label; // texto completo: o select fechado não mostra o grupo
    groups.get(s.group).append(o);
  }
}

const RULES = {
  nome: (v) => (v.trim().length >= 2 ? '' : 'Como a gente te chama? Escreva seu nome.'),
  servico: (v) => (v ? '' : 'Escolha o corte que você quer fazer.'),
  barbeiro: (v) => (v ? '' : 'Escolha um barbeiro ou "Quem estiver livre".'),
  quando: (v) => (v ? '' : 'Escolha o dia e o período em que você quer vir.'),
};

function showError(field, msg) {
  const err = $(`#${field.id}-erro`);
  err.textContent = msg;
  field.setAttribute('aria-invalid', msg ? 'true' : 'false');
}

function buildMessage(form) {
  const opt = form.quando.selectedOptions[0];
  const barber = form.barbeiro.value === 'Quem estiver livre' ? 'com quem estiver livre' : `com o ${form.barbeiro.value}`;
  return [
    `Olá! Aqui é ${form.nome.value.trim()}. Quero agendar ${form.servico.value.toLowerCase()} ${barber}.`,
    `Dia e período: ${opt?.textContent}.`,
    'Você confirma o horário pra mim?',
  ].join('\n');
}

export function initBooking(config) {
  const form = $('#agenda');
  if (!form) return;
  fillSlots(form.quando, config);

  // Links do cardápio e da equipe já preenchem o formulário.
  document.querySelectorAll('[data-service]').forEach((a) => {
    a.addEventListener('click', () => { form.servico.value = a.dataset.service; showError(form.servico, ''); });
  });
  document.querySelectorAll('[data-barber]').forEach((a) => {
    a.addEventListener('click', () => { form.barbeiro.value = a.dataset.barber; showError(form.barbeiro, ''); });
  });

  Object.keys(RULES).forEach((name) => {
    form[name].addEventListener('change', () => showError(form[name], RULES[name](form[name].value)));
  });

  const result = $('#resultado');
  const msgBox = $('#resultado-msg');
  const waLink = $('#resultado-wa');
  const pending = $('#resultado-pendente');
  const copyBtn = $('#resultado-copiar');
  const copyStatus = $('#resultado-copiado');

  form.addEventListener('submit', (ev) => {
    ev.preventDefault();
    let first = null;
    for (const [name, rule] of Object.entries(RULES)) {
      const msg = rule(form[name].value);
      showError(form[name], msg);
      if (msg && !first) first = form[name];
    }
    if (first) { first.focus(); return; }

    const text = buildMessage(form);
    msgBox.textContent = text;
    const hasNumber = /^\d{12,13}$/.test(config.whatsapp);
    waLink.hidden = !hasNumber;
    pending.hidden = hasNumber;
    if (hasNumber) waLink.href = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(text)}`;
    copyStatus.textContent = '';
    result.hidden = false;
    result.focus();
  });

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(msgBox.textContent);
      copyStatus.textContent = 'Mensagem copiada. Agora é só colar no WhatsApp da barbearia.';
    } catch {
      copyStatus.textContent = 'Não deu para copiar automaticamente. Selecione o texto acima.';
    }
  });

  $('#resultado-editar').addEventListener('click', () => { result.hidden = true; form.nome.focus(); });
}
