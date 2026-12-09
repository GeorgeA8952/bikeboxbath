# Bike Box Bath launch preparation

Target: Friday 11 December 2026. Updated 9 December 2026.

## Agreed launch scope

- One Bike Box Alan Easyfit case.
- Customers request dates; availability, payment and collection are confirmed manually.
- The existing Sites project is the working preview. Intended domain: bikeboxbath.co.uk.
- The owner will provide photographs of the actual case.
- Existing prices are retained pending owner confirmation: £11 per calendar day, five-day minimum, £150 deposit and £40 per day late return.

## What this release does

The Sites version is static. The request journey calculates a quote, collects the customer's details in page memory, and opens a prepared email draft. The customer must send it in their email app. Copy and download alternatives remain available. Opening a draft does not submit or reserve a booking.

There is no online payment, automatic confirmation, automatic email, live stock calendar or hosted rental database in the Sites version. The existing optional Node/SQLite API and protected admin remain in the repository for a separately configured server. Their tests passing does not mean the API has been deployed. The public footer hides the admin link when that service is not ready.

## Completed checks

- Larger public text and form labels, clearer contrast, mobile call to action and readable request summary.
- Request-first wording and a payment preference that can be decided later.
- Connection timeouts and retry recovery; malformed optional inputs rejected cleanly.
- Seven-day browser journey: £77 hire, £150 deposit, £227 total.
- Mobile pages checked at 320px; request review checked at 390px; desktop homepage inspected.
- All public routes checked for horizontal overflow and missing images.
- Weight calculator: 13.5kg case + 8.5kg bike = 22kg; 1kg remaining from an entered 23kg allowance.
- 32 automated tests pass, including API authentication, CSRF, overlaps, deposit arithmetic, request retries and client recovery. Build checks pass.
- Airline guide reviewed against official airline pages on 4 December. Fixed airline fees removed; customers are directed to current booking prices.

The browser automation cannot open external email applications. An actual device/email-app test and mailbox receipt/reply test are still required. No test email has been sent.

## Release gates

- [ ] Owner updates the supplied Cloudflare DNS records. Recheck domain ownership verification, SSL and HTTPS routing. Check www separately if it should be used.
- [ ] Owner confirms hello@bikeboxbath.co.uk receives mail and can reply. Test from a separate mailbox, including spam-folder checks.
- [ ] Add owned photographs of the actual rental case. The manufacturer reference photos were removed. Check alt text, colour, actual empty weight and dimensions against the rental case. Update credits.
- [ ] Confirm prices and accepted payment methods.
- [ ] Supply the trading identity/contact details, collection arrangements, cancellation/date-change policy, damage/loss arrangements, deposit return timing and privacy/record-retention decisions. Final terms and privacy copy remain incomplete until these are supplied and reviewed.
- [ ] Keep one private booking calendar or register. Block both collection and return dates for confirmed hires; check it before confirming every request. Do not describe the website calendar as live availability in email-only mode.
- [ ] Complete one end-to-end rehearsal on a real phone: quote, draft, send, receive, reply, record confirmed dates, arrange payment, handover checklist, return and deposit record.
- [ ] Enable public Site access at launch and verify the domain in a signed-out browser. The preview uses owner-only access. The public customer pages already include indexable HTML and a sitemap. Submit https://bikeboxbath.co.uk/sitemap.xml from the verified Google Search Console property after the domain is public.

## Week plan

| Date | Work | Completion evidence |
| --- | --- | --- |
| Fri 4 Dec | Polish, test, prepare domain connection | Saved Sites version, GitHub commit, passing checks |
| Sat 5 to Sun 6 Dec | Owner supplies photos, confirms mailbox/prices and business policies | Received assets and decisions; successful email round trip |
| Mon 7 Dec | Finish copy and replace reference images; verify DNS | Correct photos and policies; active domain and SSL |
| Tue 8 Dec | Rehearse one-box manual booking operations | Test request received, answered and recorded without overlapping allocation |
| Wed 9 Dec | Real-phone and signed-out device checks | Readable layout, working links, email draft/copy/download and inbox receipt |
| Thu 10 Dec | Final review and release decision | Every release gate checked; rollback version recorded |
| Fri 11 Dec | Public launch after release decision | Domain works signed out; first real enquiry monitored by owner |

This is a work plan, not a scheduled automation.

## Manual booking operating steps

1. Check the customer dates against the private calendar and check bike fit questions.
2. Reply with availability, inclusive dates, quote, final terms, agreed payment method and collection/return arrangements.
3. Once the booking is agreed, record the confirmed hire and block inclusive dates. Keep pending enquiries separate from confirmations.
4. Verify payment and deposit before collection. Check ID in person, inspect the case and record supplied parts and condition.
5. On return, record date, condition and any agreed charges. Record the actual deposit refund after processing it separately.

Do not place customer records, identity documents, passwords or payment credentials in this repository.
