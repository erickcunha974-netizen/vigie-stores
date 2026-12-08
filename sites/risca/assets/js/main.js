import { BUSINESS } from './config.js';
import { initStatus, initMenu, initReveal, initYear } from './ui.js';
import { initBooking } from './booking.js';

document.documentElement.classList.add('js');
initStatus(BUSINESS);
initMenu();
initReveal();
initYear();
initBooking(BUSINESS);
