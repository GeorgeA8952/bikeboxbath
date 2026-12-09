import { money, PRICING } from './pricing.js';

const minimumHire = PRICING.dailyPence * PRICING.minimumDays;

export function homePage() {
  return `
  <section class="hire-hero">
    <div class="shell hire-opening">
      <div class="hire-intro">
        <h1>Bike box hire<br>in Bath</h1>
        <p class="hire-intro-copy">Hire a Bike Box Alan Triathlon Aero Easyfit for your next flight. Pick up and return the box in Bath, by appointment.</p>
        <div class="hire-rate">
          <p><strong>${money(PRICING.dailyPence)}</strong> <span>a day</span></p>
          <p>${money(minimumHire)} minimum hire<br>+${money(PRICING.depositPence)} refundable deposit</p>
        </div>
        <a class="text-link" href="hire-prices.html">Full prices and hire details</a>
      </div>
      <form id="quick-dates" class="home-hire-form" action="request-dates.html" method="get">
        <h2>Get a hire quote</h2>
        <p class="quote-note">Minimum ${PRICING.minimumDays} days. Collection and return both count.</p>
        <div class="field-grid">
          <label>Collection date<input type="date" name="start" required></label>
          <label>Return date<input type="date" name="end" required></label>
        </div>
        <p class="form-error" id="quick-error" role="alert"></p>
        <div id="quick-quote" aria-live="polite"></div>
        <button class="button" type="submit">Continue with your dates</button>
        <p class="quick-footnote">We’ll confirm whether the box is free and arrange payment by email.</p>
      </form>
    </div>
  </section>

  <section class="shell collection-note">
    <figure>
      <img src="assets/bath.jpg" alt="Pulteney Bridge over the River Avon in Bath" width="840" height="540">
      <figcaption>Pulteney Bridge, Bath</figcaption>
    </figure>
    <div class="collection-copy">
      <h2>Pick up in Bath</h2>
      <p>We have one box. Once your dates are confirmed, we’ll agree a time to hand it over and a time to bring it back.</p>
      <p>Bring photo ID to collection. We’ll go through the case and its parts with you, then check them again when you return it before settling the deposit.</p>
      <a class="text-link" href="contact.html">Contact us about collection</a>
    </div>
  </section>

  <section class="shell hire-information">
    <div>
      <h2>The Easyfit case</h2>
      <p>A hard case for road and triathlon bikes. If you’re unsure about fit, tell us your bike model, frame size and handlebar setup.</p>
      <dl class="box-dimensions">
        <div><dt>Empty weight</dt><dd>Approx. 13.5 kg</dd></div>
        <div><dt>External size</dt><dd>133 × 94 × 50 cm</dd></div>
      </dl>
      <a class="text-link" href="the-bike-box.html">Case and packing details</a>
    </div>
    <div>
      <h2>Check your airline allowance</h2>
      <p>The case counts towards the packed weight. Check your airline’s size and weight rules for both flights before paying for bike carriage.</p>
      <a class="text-link" href="airline-bike-guide.html">Airline rules and weight calculator</a>
    </div>
  </section>`;
}
