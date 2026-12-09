import { money, PRICING } from './pricing.js';
import { CONTACT } from './enquiry.js';
import { faq } from './views.js';

const day = money(PRICING.dailyPence);
const minimum = money(PRICING.dailyPence * PRICING.minimumDays);
const deposit = money(PRICING.depositPence);

export function homePage() {
  return `
  <section class="bath-hero">
    <div class="shell bath-hero-grid">
      <div class="bath-hero-copy">
        <p class="eyebrow">Bath, Somerset</p>
        <h1>Bike box hire<br><em>in Bath</em></h1>
        <p class="hero-lead">Hire a Bike Box Alan Triathlon Aero Easyfit for your next flight. Collect the hard-shell case in Bath and bring it back after your trip.</p>
        <div class="hero-actions">
          <a class="button" href="request-dates.html">Request your dates</a>
          <a class="text-link" href="the-bike-box.html">Check the box and fit</a>
        </div>
        <p class="hero-contact">Questions about your bike or dates? <a href="mailto:${CONTACT}">${CONTACT}</a></p>
      </div>
      <figure class="bath-hero-photo">
        <img src="assets/bath.jpg" alt="Pulteney Bridge over the River Avon in Bath" width="1600" height="1000" fetchpriority="high">
        <figcaption>Pulteney Bridge, Bath</figcaption>
      </figure>
    </div>
  </section>
  <section aria-label="Hire at a glance" class="hire-facts">
    <dl class="shell hire-facts-grid">
      <div><dt>${day} per day</dt><dd>${PRICING.minimumDays}-day minimum · ${minimum} hire</dd></div>
      <div><dt>${deposit} deposit</dt><dd>Refundable after return inspection</dd></div>
      <div><dt>Bath collection</dt><dd>Collection and return by appointment</dd></div>
    </dl>
  </section>
  <section class="section home-quote" id="quote">
    <div class="shell home-quote-grid">
      <div>
        <p class="eyebrow">Hire prices</p>
        <h2>Know the cost<br>before you request</h2>
        <p>Collection and return both count as hire days. Your quote separates the hire charge from the refundable deposit.</p>
        <a class="text-link" href="hire-prices.html">See prices and collection details</a>
      </div>
      <form id="quick-dates" class="home-hire-form" action="request-dates.html" method="get">
        <h3>Get your hire quote</h3>
        <div class="field-grid">
          <label>Collection date<input type="date" name="start" required></label>
          <label>Return date<input type="date" name="end" required></label>
        </div>
        <p class="form-error" id="quick-error" role="alert"></p>
        <div id="quick-quote" aria-live="polite"></div>
        <button class="button" type="submit">Continue with your dates</button>
        <p class="quick-footnote">We confirm availability by email and arrange payment separately.</p>
      </form>
    </div>
  </section>
  <section class="hire-explainer">
    <div class="shell">
      <h2>How it works</h2>
      <ol class="home-hire-steps">
        <li><div><h3>Send your dates</h3><p>Tell us when you need the box and what bike you’re taking. We’ll confirm whether the box is free.</p></div></li>
        <li><div><h3>Collect in Bath</h3><p>Agree payment and a handover time. Bring photo ID and we’ll check the case and supplied parts together.</p></div></li>
        <li><div><h3>Return after your trip</h3><p>Bring the box back at the agreed time. We inspect it and settle the deposit under the agreed hire terms.</p></div></li>
      </ol>
    </div>
  </section>
  <section class="section">
    <div class="shell home-guide-grid">
      <article><p class="eyebrow">The hire case</p><h2>Check your bike fits</h2><p>The Easyfit weighs about 13.5 kg empty and measures approximately 133 × 94 × 50 cm. Send your bike model and frame size if you’d like to discuss fit.</p><a class="text-link" href="the-bike-box.html">See the Easyfit specifications</a></article>
      <article><p class="eyebrow">Before you fly</p><h2>Check your allowance</h2><p>Add the case, bike and packing weights. Check your airline’s bike rules and case dimensions for both flights.</p><a class="text-link" href="airline-bike-guide.html">Airline guide and weight calculator</a></article>
    </div>
  </section>
  <section class="section home-faq"><div class="shell faq-layout"><h2>Before your first hire</h2>${faq()}</div></section>`;
}
