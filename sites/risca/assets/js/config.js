// Dados do negócio — fonte única para status, agendamento e mensagens.
// Tudo marcado como exemplo precisa ser confirmado com a barbearia.

export const BUSINESS = {
  name: 'Risca Barbearia',
  timeZone: 'America/Sao_Paulo',

  // Número que recebe os pedidos, só dígitos com DDI e DDD (ex.: 5516999999999).
  // Vazio = agendamento mostra o aviso de configuração pendente.
  whatsapp: '',

  // Horário por dia da semana (0 = domingo). null = fechado. [abre, fecha] em horas.
  hours: { 0: null, 1: null, 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20], 6: [8, 18] },

  // Períodos oferecidos no formulário.
  periods: [
    { id: 'manha', label: 'Manhã', from: 0, to: 12 },
    { id: 'tarde', label: 'Tarde', from: 12, to: 17 },
    { id: 'noite', label: 'Fim do dia', from: 17, to: 24 },
  ],

  bookingDaysAhead: 10,
};
