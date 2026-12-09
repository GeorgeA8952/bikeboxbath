import { money, PRICING } from './pricing.js';
import { CONTACT } from './enquiry.js';

const minimumHire = PRICING.dailyPence * PRICING.minimumDays;

export function homePage() {
  return `
  <section class="shell hire-opening">
    <div class="hire-intro">
      <h1>Bike box hire in Bath</h1>
      <p>We hire out one Bike Box Alan Triathlon Aero Easyfit. Collection and return are by appointment in Bath.</p>
      <p class="hire-rate"><strong>${money(PRICING.dailyPence)} a day</strong> <span>${PRICING.minimumDays} days minimum</span></p>
      <p class="hire-price-note">Five days costs ${money(minimumHire)} plus a ${money(PRICING.depositPence)} refundable deposit. Collection and return days both count.</p>
      <a class="text-link" href="hire-prices.html">Full prices and hire details</a>
    </div>
    <form id="quick-dates" class="home-hire-form" action="request-dates.html" method="get">
      <h2>Get a quote</h2>
      <div class="field-grid">
        <label>Collection date<input type="date" name="start" required></label>
        <label>Return date<input type="date" name="end" required></label>
      </div>
      <p class="form-error" id="quick-error" role="alert"></p>
      <div id="quick-quote" aria-live="polite"></div>
      <button class="button" type="submit">Continue with your dates</button>
      <p class="quick-footnote">We’ll confirm whether the box is free and arrange payment by email.</p>
    </form>
  </section>

  <section class="shell hire-information">
    <div>
      <h2>About the box</h2>
      <p>The Easyfit is a hard case for road and triathlon bikes. If you’re unsure about fit, email us your bike model, frame size and handlebar setup.</p>
      <dl class="box-dimensions">
        <div><dt>Empty weight</dt><dd>Approx. 13.5 kg</dd></div>
        <div><dt>External size</dt><dd>133 × 94 × 50 cm</dd></div>
      </dl>
      <a class="text-link" href="the-bike-box.html">Case and packing details</a>
    </div>
    <div>
      <h2>Planning a flight?</h2>
      <p>Your airline’s allowance usually includes the case. Check the size and packed weight limits on both legs before paying to take your bike.</p>
      <a class="text-link" href="airline-bike-guide.html">Airline rules and weight calculator</a>
    </div>
  </section>

  <section class="shell collection-note">
    <div>
      <h2>Collection and return</h2>
      <p>Both are by appointment in Bath. We’ll agree times with you by email when we confirm your hire.</p>
      <p>Bring photo ID. We check the case and supplied parts with you at collection, then inspect them again when you return it before settling the deposit.</p>
      <a class="text-link" href="mailto:${CONTACT}">${CONTACT}</a>
    </div>
    <figure>
      <img src="assets/bath.jpg" alt="Pulteney Bridge over the River Avon in Bath" width="840" height="450" loading="lazy">
      <figcaption>Pulteney Bridge, Bath</figcaption>
    </figure>
  </section>`;
}
