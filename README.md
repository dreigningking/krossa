# krossa
African Logistics and Marketplace

---

KROSSA FUNCTIONAL REVIEW
Based on the current mockup (index.html)
Draft for editing

Krossa is a West African service for three jobs: booking intercity rides, sending goods, and wholesale trade. The same person can travel, ship, and buy or sell. The mockup covers Nigeria, Benin, Togo, Ghana, and Côte d’Ivoire.

This note looks at each function as the mockup shows it, then lists business problems and a proposed way to handle them.

Lines marked ***** are common developer practice. A developer would normally handle these beyond the mockup. You can skip them while editing.


1. ACCOUNT (ME)

What it does
The user saves a name, phone number, and optional email once. Ride, Send, Market, Drive, and offers reuse those details.

How the mockup does it
1. The user opens Me.
2. The user enters name and phone, and may enter email.
3. The user taps Save.
4. If the user tries to finish a booking, listing, offer, or driver form before saving, the mockup sends them to Me, then returns them to that form.
5. Me also shows draft terms, privacy, refunds, and a feedback box.

Envisioned problems
- If email is optional, then phone numbers must be verified by OTP so that people don't just enter any number.
- When a user wants to login, you will need to send OTP and it will cost the company to keep sending SMS to users just to login or verify
- The users account part needs to have navigation to their partnership with Krossa e.g Drive: Rides they've planned, Agent: Location & Receivables or Deliverables

Proposed solution
- If Phone number remains the element that uniquely identifies each user, you can use Whatsapp to send code. Its cheaper but not free. 
- You may consider using Email as the unique identifier since sending email can be free. 
- UI needs more navigation for user account

2. WALLET

What it does
The wallet is where the user keeps money on the platform. Ride, Send, and Market can later spend from that stored balance.

How the mockup does it
1. The user opens the wallet.
2. The user adds ₦5,000, ₦20,000, ₦100,000, or a typed amount between ₦100 and ₦5,000,000.
3. The mockup stores the balance and the last 20 wallet movements on the device.
4. Adding money in the demo does not contact a bank, card, or mobile-money provider.
5. The wallet is shown in naira only.

Envisioned problems
- Holding customer money in a platform wallet usually needs a payment or e-money licence from the regulator in each country of operation.
That is a heavy legal and capital requirement for a starting product.
- The wallet is naira-only, while the service is meant to work across five countries and three currencies.
- There is no withdraw, transfer, or close-wallet path for money left on the platform.
- Refund cases for money sitting in the wallet are not spelt out yet.

Proposed solution
- Remove Wallet from MVP unless you have a good finance backing.
- If you're starting with Wallet, then wallets must have top-up, spend, withdrawal, balance, transaction history.
- User may need to keep wallet for multiple currencies and have separate balances for ₦, CFA, and GH₵ since the marketplace is multicurrency
- Fund the wallet through a licensed payment gateway. Examples in this region include card, bank transfer, USSD, and mobile money, depending on the country.
- Allow withdrawal of unused wallet money back through the same licensed provider.
- If Krossa is not ready to hold customer funds, delay the wallet until the required licence is in place, and take each order payment through the gateway only.


3. PAYMENTS

What it does
Payments is how the user spends money on an order. The user can pay from the wallet balance, or pay directly through a payment gateway.

How the mockup does it
1. After a ride is booked, the user can pay the fare from the wallet.
2. After a cargo quote is approved, the shipment is paid from the wallet.
3. After a naira market offer is accepted, the deal can be paid from the wallet, including later from Orders.
4. If the wallet balance is too low, the mockup asks the user to add money and pay again.
5. There is no direct gateway checkout on the order itself. The only spend path is the wallet.
6. Deals priced in CFA or GH₵ are saved with a payable amount of zero, so they never go through this payment path.
7. Ride fares and cargo quotes are always shown in naira, even when the trip or listing is in Ghana, Benin, Togo, or Côte d’Ivoire.

Envisioned problems
- How is seat availability confirmed with driver offline when a user pays online?
- Product shows phone number so market deals can be agreed by phone or WhatsApp, which leaves payment outside the platform.
- Payment is tied to the wallet. A user who does not want to keep money on the platform has no way to pay for a single order.
- Refund rules on 'Me' page say payment is reviewed before release or refund, but there is no hold, release, or refund step on the order.
- If rides prices are determined by the vehicle owners, prices will be in their prefferred currency.
- Users seeing items in different currencies may cause confusion

Proposed solution
- On each order, let the user choose Pay from wallet or Pay with gateway.
- Charge in the currency of the trip, shipment, or listing.
- Avoid currency exchange except its in the plan.
- For market deals, there need to be a payout process to sellers after the buyer confirms receipt of goods
- Let users switch markets e.g Nigeria Market, Togo Market, etc. so each market displays products in their currency


4. RIDE: BOOK A TRIP

What it does
The user chooses two cities, a date, a ride type, and a passenger count. The mockup shows a fare, saves the request. 

How the mockup does it
1. The user chooses pick-up city and destination from a fixed list of 11 cities, and may swap them.
2. A fare appears as soon as the cities differ: ₦5,000 + (distance in km × ₦150 × passengers).
3. The user chooses ride type (cross-country ride, tour, or visitor transfer), travel date, and passenger count (1 to 50).
4. The user taps Book now. The request is saved in Orders.
5. A Pay button appears for the fare.
6. A demo live trip then ticks through the cities on that route, about every 3 seconds.

Envisioned problems
- The mockup treats every chosen date as bookable. Intercity operators run on their own days, times, and seat counts. 
A vehicle is often unavailable on the exact date the traveller picks.
- The fare is a formula. Real operators set their own prices, vehicle types, and pickup points.
- There is no list of actual trips, departure times, remaining seats, or operator names.
- Booking saves a request. No operator accepts it, and no seat is held.
- The live trip starts right after booking, even if the travel date is weeks away.
- Passenger count can go up to 50 on a form that looks like a simple car booking.

- Cross-border trips ignore border hours, travel documents, and which operators are allowed on that route.
- Tours and visitor transfers use the same intercity fare formula as a normal ride.
- There is no cancel, change-date, or refund step.
- Payment is optional after the request is saved. Is this intentional ?
- Refund to the wallet or back through the gateway, matching how the user paid, when a trip is cancelled


Proposed solution
- Let transport operators publish real trips: route, date, time, vehicle, seats, pickup point, and price.
- Ask the traveller for route, passenger count, and an approximate date or date range.
- Show matching trips on that date and on nearby dates, including sold-out and no-result states.
- Hold seats only after the traveller selects a trip and pays from the wallet or through the gateway.
***** Confirm the booking with trip details, operator contact, and pickup instructions.
***** Start live tracking only on the travel day, and only if the operator or driver updates the trip.
- Limit passenger count to the seats left on the chosen trip.
- Handle tours and visitor transfers as their own products, with their own schedules and prices.
- Allow cancel and refund according to a published rule, for example a cutoff time before departure.


5. RIDE: PLACES

What it does
Places lists visitor sites by country. Tapping a place starts a ride booking toward that country.

How the mockup does it
1. The user opens Places and expands a country.
2. The user taps a site, such as Cape Coast Castle or Grand Marché.
3. The mockup opens Book ride with that country’s main city as the destination. For Nigeria it also sets pick-up to Ibadan.

Envisioned problems
- The destination becomes the country’s main city, even when the site is in another town. Cape Coast Castle sends the user toward Accra. Grand-Bassam old town sends the user toward Abidjan.
- Places does not show opening days, entry rules, or whether a tour operator actually runs that visit.
- A visitor transfer or tour is a different product from a normal intercity seat.

Proposed solution
- Send the booking to the city or pickup point that actually serves that site.
- If Krossa offers tours, list real tour dates and prices.
- If Krossa only books transport, show nearby scheduled trips to that town.


6. RIDE: DRIVE

What it does
Drive is the partner path for people who want to drive or work with Krossa. In the mockup it is a vehicle inspection request.

How the mockup does it
1. The user chooses a vehicle type, or types another vehicle name.
2. The user enters city, car year, model, colour, and inspection date.
3. The user taps Book inspection.
4. The request is saved in Orders.

Envisioned problems
- A driver can apply with year, model, colour, and a date. There is no licence, insurance, roadworthiness, or identity check.
- The screen says “Drive or partner,” but it only books an inspection. It does not let an approved operator publish trips or seats.
- Fleet partners are mentioned in older copy, but the form is built around one vehicle.
- Inspection requests sit in the same Orders list as passenger bookings, with no approval status.

Proposed solution
- Treat Drive as operator onboarding: identity, licence, insurance, vehicle papers, and inspection.
- Approve or reject the application before any trip can be published.
- After approval, give the operator a way to add routes, dates, seats, and prices. Those trips then appear in the traveller search.
***** Keep partner applications in their own status list: submitted, inspection booked, approved, rejected.


7. SEND GOODS

What it does
The user describes goods, pickup, and destination. The mockup builds a sample quote from weight, quantity, size, goods value, and border status. After wallet payment, a shipment is created and can be tracked.

How the mockup does it
1. The user picks a goods type, or types another name.
2. The user enters quantity and weight in kg.
3. The user taps Small, Medium, or Large, or enters exact length, width, and height in feet. Small, Medium, and Large are filled in as 1×1×1, 2×2×2, and 4×3×3 feet.
4. The user may share GPS location, type a landmark, choose a Lagos pick-up market, and add a pick-up contact.
5. The user chooses delivery city, service (delivery and dispatch, or book a truck), and optional goods value.
6. The mockup quotes:
   - operating cost: ₦15,000 for delivery, ₦250,000 for a truck
   - weight and quantity
   - 1% of goods value as cover
   - parcel size from the entered dimensions
   - border clearance if the destination is outside Nigeria
7. The user approves and pays from the wallet.
8. A shipment number is created. Tracking steps are Paid, Picked up, On the road, At destination, Delivered. In the demo, the sender taps Next update, then Confirm delivery.

Envisioned problems
- Price depends on weight and size typed by the sender. Many users will guess, and some will enter low figures. The quote then undercharges, and the driver meets a heavier or larger load at pickup.
- Small, Medium, and Large still feed a dimension formula, so the user is still inside a measurement-based price.
- Pickup markets in the mockup are Lagos markets only, while delivery can be any of the 11 cities, including other countries.
- The current send form has no pickup date or delivery window.
- Goods value is optional, yet cover and border fees use that value.
- Border clearance is a flat sample fee. Real cross-border cargo needs documents, inspection, and a named clearing process.
- There is no check for prohibited or restricted goods.
- Pickup contact is optional, so the driver may arrive with nobody to hand over the goods.
***** GPS is stored and then unused in the quote or dispatch.
- Tracking is advanced by the sender. The recipient never confirms delivery.
- Payment happens before anyone at Krossa or an agent has seen the package.
- A Market listing can start a send request, but it only copies the goods name.
a shipment is refused, or a dispute is upheld.

Proposed solution
- Show fixed package types with pictures and clear limits, for example envelope, small carton, medium carton, large carton, sack, and full truck.
- Put the maximum weight and size on each picture. The user selects the package that fits.
- Set a fixed price for each package type on each route, plus a published extra for cross-border delivery.
- At pickup, the driver or agent checks the package against the chosen type. If it is over the limit, the sender pays the next package price or the parcel is refused.
***** Ask for pickup date, recipient name, recipient phone, and a required pickup contact.
- Expand pickup points beyond Lagos if Send is meant to work across the five countries.
- Make goods value required when cover is offered, and show the cover as a clear add-on.
- For cross-border sends, collect the documents the route needs and quote clearance as its own step.
- Let the driver or agent update tracking. Let the recipient confirm delivery.
- Take payment from the wallet or through the gateway after the package type and route are chosen, and adjust only if pickup inspection finds a larger package.


8. SEND: AGENTS

What it does
A market shop can register as a Krossa agent. The shop receives goods so a driver can collect many parcels in one visit.

How the mockup does it
1. The user chooses a market, enters shop number or landmark, and chooses opening hours.
2. The user taps Register as agent.
3. The application is saved in Orders.

Envisioned problems
- Anyone can register a shop with a market name and a landmark. There is no visit, ID check, or approval.
- The agent never appears in the send flow. A sender cannot choose “drop at this agent.”
- There is no record of parcels received, collected, or missing.
- Agent applications sit in the same Orders list as customer shipments.

Proposed solution
- Approve agents after identity and shop checks.
- Show approved agents as pickup or drop-off points in Send.
- Give each agent a simple list of parcels waiting for collection, with a scan or code at handover.
- Pay or settle agents under a written commission rule, through the payment provider, after collected parcels are confirmed.


9. MARKET: SEE GOODS

What it does
The user browses wholesale listings, filters them, opens a listing, contacts the trader, starts a ride or a send, or makes an offer.

How the mockup does it
1. The user chooses Sellers, Buyers, or Suppliers.
2. The user browses cards with picture, unit, name, price, rating, and sometimes a Verified mark.
3. Search can filter by goods, city, unit, and category.
4. Opening a listing shows Call, WhatsApp, Send goods, Ride there, and Make offer.
5. Sample listings use a placeholder phone number.

Envisioned problems
- Call and WhatsApp take the deal off the platform. Krossa then cannot see the price, collect a fee, or help in a dispute.
***** Verified marks and star ratings on sample listings are generated, not earned.
- Phone numbers on real listings would be public, which invites spam and off-platform payment.
- Ride there uses the seller’s city as the destination. It does not book a goods pickup.
- Send goods copies only the item name.
- Buyer listings sit in the same board as seller stock, which can confuse a wholesale buyer looking for goods to purchase.
- There is no stock count, so a listing can stay visible after the goods are sold.

Proposed solution
- Keep Call and WhatsApp as optional contact, and make the paid path an in-app offer plus wallet or gateway payment.
- Show Verified only after identity or business checks.
- Hide the full phone number until a deal is accepted, or route contact through the app.
- When a buyer wants delivery, start Send with goods, quantity, seller city, and buyer city already filled.
- Separate “I want to buy” requests from goods for sale.
- Let the seller mark quantity available, and hide or close the listing when it is gone.


10. MARKET: MAKE AN OFFER

What it does
A buyer proposes a unit price and quantity. The seller has 3 minutes to accept or decline. An accepted naira deal can be paid from the wallet, then rated.

How the mockup does it
1. The buyer opens a listing and taps Make offer.
2. The buyer enters a price, or taps 5%, 10%, or 15% less, and sets a quantity at or above the minimum order.
3. A 3-minute timer starts.
4. The mockup shows a seller test screen with Accept and Decline, so one person can play both sides.
5. Accept saves the deal in Orders. Decline or timeout lets the buyer try again.
6. After a deal, the buyer can rate the seller from Orders.

Envisioned problems
- Three minutes is too short for wholesale trade. Sellers are often in the market, on the road, or serving another customer.
***** The buyer can accept their own offer on the test seller screen. A real product needs two separate accounts.
- There is no counter-offer. The seller can only accept or decline.
- CFA and GH₵ deals cannot be paid in the naira wallet.
- Payment is optional after the deal is saved, so an accepted deal can sit unpaid.
- Rating is available after the deal is saved, even if goods were never delivered.
- There is no delivery, inspection, or dispute step between “deal agreed” and “rate this seller.”

Proposed solution
- Give the seller a longer reply window, such as several hours or until the end of the next market day, with a notice on the seller’s phone.
- Let the seller accept, decline, or send a counter-offer.
- After acceptance, ask the buyer to pay from the wallet or through the gateway within a set time. If payment does not arrive, release the deal.
- Hold the money until the buyer confirms receipt or the dispute window ends.
- Open rating only after delivery or a completed pickup.
- Use the listing currency for the offer, the payment, and the receipt.


11. MARKET: POST GOODS

What it does
A seller, supplier, or buyer publishes a listing with pictures, category, unit, minimum order, price, and city.

How the mockup does it
1. The user chooses Seller, Supplier, or Buyer.
2. The user adds 3 to 5 pictures.
3. The user chooses a category and enters the goods name.
4. The user chooses unit, minimum order, currency, and price. A supplier also enters grade, origin, and packaging.
5. The user chooses city, may add details, and taps Post now.
6. The listing appears in See goods on the same device.

Envisioned problems
- A new listing is public as soon as it is posted. There is no review for fake goods, prohibited goods, or stolen pictures.
- Three pictures are required, but the mockup cannot tell whether the pictures show the actual goods.
- Buyers can post on the same form as sellers, which mixes demand posts with supply.
- Price and minimum order are free text numbers, with no check against the unit. A “dozen” listing can still be priced like a single item with no warning.
- Supplier export fields are short and optional in practice, while export buyers usually need grade, moisture, packing, and available quantity.
***** Listings live on one device, so other buyers never see them.

Proposed solution
- Review first listings, and review any listing in a sensitive category, before it goes public.
- Require pictures of the actual goods, and allow Krossa to hide a listing that fails review.
- Give buyers a “wanted” form, separate from seller stock.
- Ask for available quantity, unit, and price in a consistent way, and show the total for the minimum order.
- For suppliers, require quantity, grade, packing, origin, and ready date.
***** Store listings on the server so every buyer sees the same board.


12. ORDERS

What it does
Orders keeps rides, shipments, market deals, inspections, and agent applications in one history.

How the mockup does it
1. The user opens Orders.
2. Each item shows its saved details.
3. The user can pay an unpaid ride or naira market deal from the wallet, see a paid mark, rate a seller, or remove the request.

Envisioned problems
- Remove can delete a paid ride or an accepted deal, with no cancel rule and no refund.
- A ride can sit unpaid. A shipment is paid at quote time. A market deal may be unpaid. The list does not use one clear status for every order.
***** There is no receipt, operator name, driver contact, or support action.
- Tracking for sends lives on the Send screen, while Orders only stores a short shipment line.
- Inspection and agent applications look like customer orders.

Proposed solution
***** Give every order a status such as awaiting payment, paid, confirmed, in progress, delivered, cancelled, or refunded.
- Replace Remove with Cancel, and apply the refund rule for that service.
***** Show a receipt after wallet or gateway payment.
- Put ride trip details and shipment tracking on the order itself.
- Keep partner applications out of the customer order list, or mark them clearly as applications.


13. LANGUAGE AND LISTEN

What it does
The user can switch language and have the current screen read aloud.

How the mockup does it
1. The user chooses English, French, Yoruba, Hausa, or Igbo.
2. French covers most screens. Yoruba, Hausa, and Igbo cover main menus, buttons, and some questions. Other text stays in English.
3. Listen reads the current screen. After it is on, taps and focused fields are also read.
4. If the phone has no voice for Yoruba, Hausa, or Igbo, Listen says that voice is not available yet.

Envisioned problems
- A Yoruba, Hausa, or Igbo user still meets English on many form fields, quotes, and errors.
- Listen depends on voices installed on the phone.
- Read-aloud of a long market list can become noisy if it tries to speak too much of the page.

Proposed solution
- Translate the full booking, payment, send, and offer paths in every supported language before launch in those markets.
- Keep Listen for the current step and the main action, and use a recorded or high-quality voice where the phone has none.
- Test the spoken flow with users who rely on it, including market traders and first-time smartphone users.


14. CROSS-CUTTING BUSINESS ISSUES

These issues sit across more than one function.

- The mockup is a five-country service with one naira wallet and one sample fare table. Each country has its own currency, payment habits, and transport rules.
- Nothing in the mockup is confirmed by a second party. Rides, sends, offers, inspections, and agent sign-ups all complete on the same device.
***** Trust marks, ratings, live trip movement, and shipment tracking are simulated.
- There is no operator, driver, seller, or agent side of the product, even though every service depends on those people.
- Payment, refund, and dispute text exists in draft form, while the live path is “pay from wallet” or “call the trader.”

Proposed direction for the first real version
1. Verify phone accounts.
2. Let approved operators publish ride trips, and let travellers search by route and approximate date.
3. Price Send from pictured package types and route, then check the package at pickup.
4. Run Market offers in the app, with payment from the wallet or gateway and release after delivery.
5. Keep wallet top-up, withdrawal, and direct order payment on a licensed gateway, and keep a clear paid / refunded record on each order.

