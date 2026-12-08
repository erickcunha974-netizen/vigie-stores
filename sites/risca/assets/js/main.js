import { BUSINESS } from './config.js';
import { initStatus, initMenu, initReveal, initYear, initActionBar } from './ui.js';
import { initBooking } from './booking.js';

document.documentElement.classList.add('js');
initStatus(BUSINESS);
initMenu();
initReveal();
initYear();
initActionBar();
initBooking(BUSINESS);
