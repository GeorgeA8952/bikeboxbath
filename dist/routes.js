export const origin = 'https://bikeboxbath.co.uk';

export const pages = {
  home: {
    file: 'index.html', path: '',
    title: 'Bike Box Hire in Bath | Bike Box Bath',
    description: 'Hire a Bike Box Alan Triathlon Aero Easyfit in Bath, Somerset. £11 per day, five-day minimum and a £150 refundable deposit. Request your dates.',
    index: true,
  },
  box: {
    file: 'the-bike-box.html',
    title: 'Bike Box Alan Easyfit Hire in Bath | Bike Box Bath',
    description: 'Check the weight, dimensions and bike fit of the Triathlon Aero Easyfit hard-shell bike travel case available to hire in Bath.',
    index: true,
  },
  pricing: {
    file: 'hire-prices.html',
    title: 'Bike Box Hire Prices & Collection | Bike Box Bath',
    description: 'See bike box hire costs, the refundable deposit and example quotes. Learn how to request dates, collect in Bath and return the case.',
    index: true,
  },
  airlines: {
    file: 'airline-bike-guide.html',
    title: 'Flying with a Bike: Airline Guide & Weight Calculator | Bike Box Bath',
    description: 'Compare bike carriage rules from easyJet, Ryanair, Jet2, British Airways and TUI. Calculate your packed bike box weight before you fly.',
    index: true,
  },
  about: {
    file: 'contact.html',
    title: 'Contact & Collection in Bath | Bike Box Bath',
    description: 'Contact Bike Box Bath about hire dates, bike fit and collection or return by appointment in Bath, Somerset.',
    index: true,
  },
  enquire: {
    file: 'request-dates.html',
    title: 'Request Bike Box Hire Dates | Bike Box Bath',
    description: 'Choose your hire dates and prepare your bike box hire request. We confirm availability and arrange payment and collection by email.',
    index: true,
  },
  terms: {
    file: 'hire-terms.html',
    title: 'Hire Terms | Bike Box Bath',
    description: 'Read Bike Box Bath’s hire charges, collection checks, return process and deposit arrangements.',
  },
  privacy: {
    file: 'privacy.html',
    title: 'Privacy Notice | Bike Box Bath',
    description: 'How Bike Box Bath handles hire enquiries, contact information and rental records.',
  },
  credits: {
    file: 'credits.html',
    title: 'Image Credits & Sources | Bike Box Bath',
    description: 'Sources for Bike Box Bath’s local photography, product specifications, fonts and airline policies.',
  },
  admin: {
    file: 'rental-admin.html',
    title: 'Rental Admin | Bike Box Bath',
    description: 'Sign in to the Bike Box Bath rental service.',
  },
};

export const pathFor = route => route === 'home' ? './' : pages[route].file;
export const canonicalFor = route => origin + '/' + (pages[route].path ?? pages[route].file);

const aliases = new Map([['book', 'enquire'], ['contact', 'about']]);

export function routeFor(url) {
  const legacy = url.hash.match(/^#\/([^?]*)/);
  if (legacy) {
    const key = aliases.get(legacy[1]) ?? (legacy[1] || 'home');
    return Object.hasOwn(pages, key) ? key : null;
  }
  const file = url.pathname.split('/').at(-1);
  if (file === 'home' || file === '') return 'home';
  return Object.keys(pages).find(key => pages[key].file === file) ?? null;
}
