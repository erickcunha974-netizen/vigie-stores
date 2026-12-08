// Dados do negócio — fonte única para status, agendamento e mensagens.
// Fontes: Instagram @sev7enbarber (WhatsApp da bio) e ficha do Google Maps (horários).

export const BUSINESS = {
  name: 'Sev7en Barber',
  timeZone: 'America/Sao_Paulo',

  // Número que recebe os pedidos, só dígitos com DDI e DDD (ex.: 5516999999999).
  // Vazio = agendamento mostra o aviso de configuração pendente.
  whatsapp: '5567996593713',

  // Horário por dia da semana (0 = domingo). null = fechado. [abre, fecha] em horas.
  hours: { 0: null, 1: [7, 19], 2: [7, 19], 3: [7, 19], 4: [7, 19], 5: [7, 19], 6: [7, 19] },

  // Períodos oferecidos no formulário.
  periods: [
    { id: 'manha', label: 'Manhã', from: 0, to: 12 },
    { id: 'tarde', label: 'Tarde', from: 12, to: 17 },
    { id: 'noite', label: 'Fim do dia', from: 17, to: 24 },
  ],

  bookingDaysAhead: 10,
};
