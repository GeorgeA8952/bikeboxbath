import { homePage } from './home.js';
import { boxPage, hirePage, aboutPage, airlinesPage, termsPage, privacyPage, creditsPage, pageIntro } from './views.js';

export const renderPage = {
  home: homePage,
  box: boxPage,
  pricing: hirePage,
  about: aboutPage,
  airlines: airlinesPage,
  terms: termsPage,
  privacy: privacyPage,
  credits: creditsPage,
  enquire: () => `<div id="hire-root">
    ${pageIntro('Bike box hire in Bath', 'Request your hire dates', 'Choose your dates and get a quote. We confirm availability by email and arrange payment separately.')}
    <noscript><div class="shell reading-copy">
      <p>Email your collection and return dates, bike model and frame size to <a href="mailto:hello@bikeboxbath.co.uk">hello@bikeboxbath.co.uk</a>.</p>
      <p><a href="hire-prices.html">See hire prices and collection details</a>.</p>
    </div></noscript>
  </div>`,
  admin: () => '<div id="admin-root"><section class="section"><div class="shell"><h1>Rental admin</h1></div></section></div>',
};
