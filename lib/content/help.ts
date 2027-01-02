export type HelpTopic = readonly [slug: string, title: string, blurb: string];
export type HelpArticle = readonly [slug: string, topic: string, title: string, blurb: string, body: readonly string[]];
export const HELP_TOPICS: readonly HelpTopic[] = [
 [
  "orders-and-delivery",
  "Orders and delivery",
  "Tracking, delays, confirming delivery"
 ],
 [
  "offers-and-bulk-quotes",
  "Offers and bulk quotes",
  "How offers, counters and chats work"
 ],
 [
  "wallet-and-pin",
  "Wallet and PIN",
  "Deposits, withdrawals, Tòrkárà Shield, PIN reset"
 ],
 [
  "returns-and-refunds",
  "Returns and refunds",
  "Fitment, return requests, refunds"
 ],
 [
  "selling-on-torkara",
  "Selling on Tòrkárà",
  "Sign-up, verification, listings, payouts"
 ],
 [
  "account-and-settings",
  "Account and settings",
  "Country, currency, security, notifications"
 ],
 [
  "buying-guides",
  "Buying guides",
  "Find the right part and avoid bad ones"
 ]
] as unknown as readonly HelpTopic[];
export const HELP_ARTICLES: readonly HelpArticle[] = [
 [
  "track-your-order",
  "orders-and-delivery",
  "How to track your order",
  "See where your order is and what each status means.",
  [
   "Open your dashboard and choose Orders. Every order shows a progress bar with five steps: Placed, Confirmed, Shipped, Delivered and Fit confirmed.",
   "## What each status means",
   "- Placed: you have paid and your money is protected by Tòrkárà Shield.",
   "- Awaiting shipment: the seller is preparing your order.",
   "- Shipped: GIG Logistics has collected the package. Use the waybill on the order page to follow it.",
   "- Delivered: GIG Logistics has delivered it or it is ready for you to collect. You now have 5 days to confirm fitment or request a return or refund.",
   "- Fit confirmed: you confirmed the part fits and the money was released to the seller.",
   "If something looks wrong, use Message seller on the order or contact support.",
   "You can also follow delivery without signing in. Open Track an Order and enter the order number. Orders with parts from more than one merchant show each shipment separately."
  ]
 ],
 [
  "shipped-and-delivered",
  "orders-and-delivery",
  "What “shipped” and “delivered” mean",
  "Why the seller confirms both steps and what happens after.",
  [
   "Sellers confirm two things on every order. First they prepare the order for GIG Logistics pickup. Then GIG Logistics collects, moves and delivers it, and the shipment status updates as it goes.",
   "Confirming delivery starts your 5-day window. During that time your money stays protected by Tòrkárà Shield, so you can check the part before the seller is paid.",
   "## If delivery was confirmed but you have not received the order",
   "Tell us straight away through Contact us and include your order number. Do not confirm fitment. We will review the courier details and keep the payment protected while we look into it."
  ]
 ],
 [
  "order-is-late",
  "orders-and-delivery",
  "My order is late",
  "What to do when delivery takes longer than expected.",
  [
   "1. Open the order in your dashboard and check the status and tracking details.",
   "2. Select Message seller and ask for an update. Sellers can see tracking and courier details.",
   "3. If the seller has not replied or the parcel is stuck, contact support with your order number.",
   "Your money stays protected by Tòrkárà Shield until delivery is confirmed, so you are not paying for an order that has not arrived. You can ask to cancel an order that has not shipped."
  ]
 ],
 [
  "international-orders-and-customs",
  "orders-and-delivery",
  "Ordering from another country: duties and customs",
  "How cross-border orders work and who pays import charges.",
  [
   "Many sellers ship to several countries across Africa. The listing shows where a seller delivers. If a seller does not ship to your country, you cannot add the part to your cart.",
   "## Duties, taxes and customs",
   "Import duties, taxes and customs fees depend on your country and the value and type of part. Unless a listing says otherwise, they are your responsibility and may be collected by the courier on delivery.",
   "## Tips",
   "- Check the delivery time shown on the listing. Customs can add days.",
   "- Make sure your delivery address and phone number are complete so the courier can reach you.",
   "- Keep the order confirmation. Customs may ask for proof of purchase."
  ]
 ],
 [
  "cancel-an-order",
  "orders-and-delivery",
  "Can I cancel an order?",
  "When you can cancel and what happens to your money.",
  [
   "You can ask to cancel while an order is still awaiting shipment. Open the order in your dashboard and choose Cancel order, or message the seller.",
   "If the seller agrees, the payment for the order is returned to your Tòrkárà Wallet. Once an order has shipped it can no longer be cancelled. After delivery you can request a return or refund instead."
  ]
 ],
 [
  "how-offers-work",
  "offers-and-bulk-quotes",
  "How offers work",
  "Name your price on negotiable parts.",
  [
   "Some parts are sold by negotiation only. They show a Make offer badge and an asking price.",
   "1. Open the part and enter your offer in the Name your price box.",
   "2. Send the offer. The seller can accept it, decline it or send a counter-offer.",
   "3. If you accept the final price, the part is added to your cart at the agreed price.",
   "4. Pay from your wallet. The money is protected by Tòrkárà Shield, like any other order.",
   "You must be signed in to make an offer. You can follow every offer in My offers in your dashboard."
  ]
 ],
 [
  "counter-offers-and-expiry",
  "offers-and-bulk-quotes",
  "Counter-offers and expiry",
  "How long offers last and how to answer a counter.",
  [
   "When a seller sends a counter-offer you can accept it, send another counter or decline it. Each offer or counter lasts for the time shown and then expires.",
   "If you accept, the agreed price applies to that product and quantity. Add it to your cart and pay to complete the deal.",
   "An accepted offer is only completed when you pay. If you do not pay before it expires, the price may no longer apply."
  ]
 ],
 [
  "request-a-bulk-quote",
  "offers-and-bulk-quotes",
  "How to request a bulk quote",
  "Chat with a distributor for quantity pricing.",
  [
   "Wholesale parts from distributors show a Bulk only badge and a minimum order quantity.",
   "1. Open the product and enter how many you need.",
   "2. Select Chat with distributor. The chat opens in Messages in your dashboard.",
   "3. Agree quantity, price, delivery and timing with the distributor. They can send a formal quote.",
   "4. When you accept the quote, you pay from your wallet and the money is protected by Tòrkárà Shield until delivery and fitment are confirmed.",
   "Keep the whole conversation on Tòrkárà so you stay protected."
  ]
 ],
 [
  "tips-for-better-offers",
  "offers-and-bulk-quotes",
  "Tips to get your offer accepted",
  "Make offers sellers are likely to say yes to.",
  [
   "- Offer a fair price. Very low offers are usually declined.",
   "- Compare other sellers on the product page before you offer.",
   "- Buying more than one? Say so in a message. Sellers often give a better price for quantity.",
   "- Reply quickly to counter-offers so they do not expire.",
   "- Be polite and clear about the vehicle and part number you need."
  ]
 ],
 [
  "keep-deals-on-torkara",
  "offers-and-bulk-quotes",
  "Why you should keep deals on Tòrkárà",
  "Tòrkárà Shield and Buyer Protection only cover orders paid here.",
  [
   "If a seller asks you to pay outside Tòrkárà, do not. Payments made outside the platform have no Tòrkárà Shield, no Buyer Protection and no refund route.",
   "Report any seller who asks you to move a deal off the platform using Contact us. We may suspend sellers who do this."
  ]
 ],
 [
  "how-shield-works",
  "wallet-and-pin",
  "How Tòrkárà Shield works",
  "Buy with confidence. Pay with protection.",
  [
   "When you pay, your money does not go straight to the seller. It is protected by Tòrkárà Shield until delivery is confirmed and the five-day period ends.",
   "1. GIG Logistics collects the order from the merchant and delivers it.",
   "2. You have 5 days after delivery to confirm the part fits, or to request a return or refund.",
   "3. If you confirm fitment, the money is released to the seller immediately. If you do nothing, it is released when the 5 days end.",
   "4. If you request a return or refund, the payment stays protected until the request is resolved.",
   "For sellers, the order amount is added to the wallet balance only when it is released."
  ]
 ],
 [
  "deposit-money",
  "wallet-and-pin",
  "How to deposit money into your wallet",
  "Add funds using the methods shown for your country.",
  [
   "1. Open Wallet in your dashboard.",
   "2. In Deposit money, choose a method and enter the amount.",
   "3. Follow the steps to pay. Funds appear once the payment is confirmed.",
   "Fees, if any, are shown before you confirm. Other people can also send money to your wallet using your wallet ID. Share it only with people you trust."
  ]
 ],
 [
  "withdraw-money",
  "wallet-and-pin",
  "How to withdraw money",
  "Pay out to up to two saved accounts with your PIN.",
  [
   "You can withdraw available wallet money to a bank or payout account you have saved.",
   "1. Add an account first in Settings under Withdrawal accounts. You can save up to 2 accounts, and each must be in your own or your business’s name.",
   "2. Open Wallet, choose the account, enter the amount and your 4-digit PIN.",
   "3. Confirm. Processing time and any fee are shown before you confirm.",
   "Proceeds still protected by Tòrkárà Shield cannot be withdrawn until they are released to your wallet."
  ]
 ],
 [
  "create-or-reset-your-pin",
  "wallet-and-pin",
  "Create, change or reset your wallet PIN",
  "Your 4-digit PIN protects every withdrawal and purchase.",
  [
   "## Create your PIN",
   "The first time you open your wallet you are asked to create a 4-digit PIN and confirm it. Choose four digits you will remember and avoid obvious ones such as 1234.",
   "## Change your PIN",
   "Go to Settings, open Wallet PIN, enter your current PIN, then your new PIN twice.",
   "## Forgot your PIN",
   "Select Forgot PIN and we will verify it is you by email or phone before you set a new one. We never ask you for your PIN, so never share it.",
   "After several wrong attempts we may lock wallet actions for a short time to keep your money safe."
  ]
 ],
 [
  "released-proceeds",
  "wallet-and-pin",
  "When do sales reach my wallet? (sellers)",
  "Why sales are not in your wallet straight away.",
  [
   "For orders that are paid but not yet released, the money stays protected by Tòrkárà Shield. You can follow each order’s progress (awaiting shipment, shipped, delivered) in Orders.",
   "Money is added to your wallet when the buyer confirms fitment, or when the 5 days end with no return request. Tòrkárà’s commission is deducted automatically at that point (see the Seller fees page). For buyers, the money for an order stays protected by Tòrkárà Shield until it is released."
  ]
 ],
 [
  "wallet-fees-and-currencies",
  "wallet-and-pin",
  "Wallet fees and currencies",
  "What you pay and how currencies are shown.",
  [
   "Any fee or currency conversion is shown before you confirm a deposit, payment or withdrawal. Sellers pay a commission on each completed sale, deducted automatically; see the Seller fees page.",
   "You can view prices in many currencies using the currency icon in the header. Where we convert prices, the amount shown is an estimate and you see the final amount before you pay."
  ]
 ],
 [
  "confirm-fitment",
  "returns-and-refunds",
  "How to confirm fitment",
  "Check the part, then release your payment.",
  [
   "Once the seller confirms delivery, check the part against your vehicle. Compare the part number and test fit if you can.",
   "- If it fits, open Orders in your dashboard and select Confirm fitment. The money is released to the seller.",
   "- If it does not fit or something is wrong, select Request return or refund instead.",
   "Confirming fitment ends your Buyer Protection for that order, so only confirm when you are happy."
  ]
 ],
 [
  "request-a-return-or-refund",
  "returns-and-refunds",
  "How to request a return or refund",
  "Step by step, from your dashboard.",
  [
   "1. Open Orders in your dashboard and find the delivered order.",
   "2. Select Request return or refund.",
   "3. Choose what went wrong: it does not fit, wrong part, arrived damaged, not as described, or other.",
   "4. Choose what you want: a refund to your wallet, a replacement part, or return the part and then refund.",
   "5. Add clear photos and submit.",
   "You must do this within 5 days of confirmed delivery. Your payment stays protected while the seller responds.",
   "For other order problems, such as an item that never arrived or a suspected counterfeit part, use Disputes in your dashboard. You can follow every dispute there."
  ]
 ],
 [
  "what-can-be-returned",
  "returns-and-refunds",
  "What can be returned?",
  "When a return or refund is covered.",
  [
   "## Covered",
   "- The part does not fit the vehicle it was described as fitting.",
   "- You received the wrong part.",
   "- The part arrived damaged.",
   "- The part is not as described, or is counterfeit or falsely labelled.",
   "## Usually not covered",
   "- Change of mind, unless the seller’s listing offers it or the law gives you that right.",
   "- Parts that have been installed, modified or damaged by misuse.",
   "- Cases where the fitment details you gave were wrong."
  ]
 ],
 [
  "how-refunds-are-paid",
  "returns-and-refunds",
  "How refunds are paid",
  "Refunds go to your Tòrkárà Wallet.",
  [
   "Approved refunds are paid to your Tòrkárà Wallet. Where the part must be returned, the refund completes when the seller receives it or the courier confirms delivery to the seller.",
   "Return delivery is paid by whoever made the mistake. The seller pays when they sent the wrong part, gave incorrect compatibility information, or the part was damaged, not as described or counterfeit. You pay when you ordered the wrong part or gave incorrect vehicle information. You can then withdraw the refunded money to a saved account."
  ]
 ],
 [
  "if-the-seller-disputes",
  "returns-and-refunds",
  "What if the seller disputes my request?",
  "How we review disagreements.",
  [
   "A seller can approve your request or dispute it with evidence. If you and the seller cannot agree, our team reviews the order, messages, photos and tracking, and makes a decision. Your payment stays protected while we review.",
   "Add as much detail and as many clear photos as you can when you submit your request. It speeds up the review."
  ]
 ],
 [
  "open-a-seller-account",
  "selling-on-torkara",
  "How to open a seller account",
  "Four short steps, then we verify your business.",
  [
   "Go to Seller Center and select Start sign-up. The questions are grouped into four steps, each on its own screen. You can go back to an earlier step to change an answer. Your answers stay on the page while you fill them in, so finish in one visit.",
   "Step 1, Your business: choose merchant or distributor, then enter your business name, your store username, and your country and currency.",
   "Step 2, Owner and sign-in: the owner’s first and last name and gender, your business email and phone number, and the password you will use to sign in to Seller Center.",
   "Step 3, What you sell: the vehicle systems your parts belong to, such as Engine, Braking or Suspension, and where you ship: your country only, selected countries, or all supported countries.",
   "Step 4, Verify and submit: say how your business is registered, upload your business documents (KYB) and the owner’s ID documents (KYC), check your answers and agree to the seller terms. The documents we ask for depend on your business country.",
   "After you submit, we verify your business. You can set up your wallet and draft listings while you wait. Your store goes live once you are verified."
  ]
 ],
 [
  "seller-verification-documents",
  "selling-on-torkara",
  "Verification (KYB) documents",
  "What we ask for and why.",
  [
   "We verify every seller so buyers can trust the marketplace. You will be asked for:",
   "- A business registration certificate or equivalent.",
   "- Government identification for the owner.",
   "- Proof of address or a photo of your store or workshop.",
   "The exact documents depend on your business country, so you see the right list once you pick it. See KYB and KYC requirements by country for every market we serve. Make sure files are clear and complete. We may ask for more information. Verification time is shown after you submit."
  ]
 ],
 [
  "blue-and-gold-tick",
  "selling-on-torkara",
  "Blue tick and gold tick",
  "What the badges mean.",
  [
   "Merchants (verified shops, workshops and retailers) receive a blue tick. Distributors (verified wholesale suppliers) receive a gold tick.",
   "The badge appears next to your name on listings, your store and in messages. It shows that we verified your business registration. It is not a guarantee of any product, and we can remove it if rules are broken."
  ]
 ],
 [
  "list-a-product",
  "selling-on-torkara",
  "How to list a product and choose how it sells",
  "Normal product or Negotiation, and where it fits.",
  [
   "In your dashboard open Inventory and select Add product. Fill in the title, part number, condition, price and stock.",
   "## Classify the part",
   "- Vehicle type: Car, Bus, Truck, Trailer, Motorcycle or Tricycle. This is the kind of vehicle the part is for.",
   "- System category: choose the one of the 17 vehicle systems the part belongs to, such as Braking, Engine or Lubrication. Parts are listed under the system, not under smaller subsystems.",
   "- Compatibility: add every vehicle the part fits by make, model and year. Cars, trucks and motorcycles have make and model lists. For Bus, Trailer and Tricycle you type the make and model.",
   "## Choose how it sells",
   "- Normal product: buyers add it to the cart and pay your price.",
   "- Negotiation: buyers send their own price. You accept, reject or counter, and they can answer your counter. Negotiation products are not included in discounts or flash sales.",
   "Distributors can also add wholesale items from Catalogue with a minimum order quantity.",
   "Label the condition honestly as New or Tokunbo (Used). You can change a product’s listing method later from Inventory."
  ]
 ],
 [
  "promotions-and-flash-sales",
  "selling-on-torkara",
  "Discounts, store-wide offers and flash sales",
  "Promote your parts, and see who pays for the discount.",
  [
   "Open Promotions in your dashboard to create a promotion for your parts.",
   "## What you can create",
   "- Product discount: a percentage or fixed amount off one product, for the dates you choose.",
   "- Store-wide promotion: a percentage or fixed amount off every fixed-price product in your store. A fixed amount comes off each product, one product at a time.",
   "- Flash sale: pick individual fixed-price products, set the discount and choose how long each product stays in Flash Sales, up to seven days.",
   "Discounts apply automatically. Buyers do not need a code.",
   "## Rules",
   "- Discounts up to 30% off need no approval. A discount above 30% and up to 50% off waits for Admin approval before it starts. No discount can be more than 50% off a product.",
   "- Only one promotion applies to a product at a time, the one with the lowest price. Promotions do not stack.",
   "- Negotiation products and negotiated prices are never discounted.",
   "- You can pause, resume or end your own discounts at any time. A flash sale can be ended.",
   "- Coupons are issued only by Tòrkárà. Sellers cannot create promo codes.",
   "## Who pays for a discount",
   "Discounts you create come off your payout. Tòrkárà may fund or share the cost of a flash sale or campaign it approves. Where Tòrkárà funds part of a discount, you only carry your own share.",
   "Example: a ₦100,000 part has a ₦10,000 discount that Tòrkárà fully funds. The buyer pays ₦90,000 and your payout stays ₦100,000."
  ]
 ],
 [
  "ship-and-confirm-delivery",
  "selling-on-torkara",
  "How to ship and confirm delivery",
  "Mark shipped, then confirm delivery honestly.",
  [
   "1. When an order is paid, pack it to the measurements on your listing.",
   "2. In Orders select Mark as ready for pickup, then request a GIG Logistics pickup date where it is offered.",
   "3. GIG Logistics collects and delivers the parcel. The shipment status and waybill update on the order page.",
   "Delivery starts the buyer’s 5-day window, and funds are released when they confirm fitment or the window ends."
  ]
 ],
 [
  "fees-and-payouts",
  "selling-on-torkara",
  "Fees and payouts",
  "The commission on each completed sale, and when you get paid.",
  [
   "Tòrkárà takes a commission on each completed sale. It is calculated on the item price (not delivery or VAT) and deducted automatically when the order is released to you, so the amount that reaches your wallet is already net. If an order is refunded, no commission is taken.",
   "## Advertising and taxes",
   "Advertising is optional. You apply, Tòrkárà reviews it, and the fee is taken from your wallet only after approval. Where VAT legally applies it is shown separately, and it is a government tax, not a Tòrkárà platform fee.",
   "## Payouts",
   "Order proceeds are added to your wallet when released. You can then withdraw to up to 2 saved accounts using your PIN. You are responsible for your own taxes."
  ]
 ],
 [
  "advertise-your-store",
  "selling-on-torkara",
  "How to advertise your store or offers",
  "Run banners on the homepage, categories and search.",
  [
   "Open Spotlight from the footer or from your dashboard. Choose a placement and a package, choose what you want to promote, and set a start date. The fee is shown before you pay.",
   "## How payment works",
   "- Nothing is charged when you apply.",
   "- Tòrkárà reviews every application. If it is approved, the fee is taken from your Tòrkárà Wallet.",
   "- If your wallet balance is too low, the campaign waits. Fund your wallet and pay from the Advertising tab.",
   "- A campaign is only scheduled after payment succeeds.",
   "Third-party ads are labelled Sponsored. Your own store promotions are not."
  ]
 ],
 [
  "create-an-account",
  "account-and-settings",
  "Create an account",
  "Sign up for an individual account in a minute.",
  [
   "Select the account icon in the header and choose Sign up, or continue with Google. Enter your first and last name, a username, your gender, your email address, your phone number (optional) and a password, then select Create account. Your username can never be changed.",
   "The first time you sign in, you review and accept the Terms of Use and the Privacy Policy and confirm that you are 18 or older. An individual account can buy parts and can also list parts for sale.",
   "Dashboards, your wallet and messages are only available to signed-in accounts. Businesses sign up through Seller Center and get a merchant or distributor dashboard."
  ]
 ],
 [
  "change-country-currency-language",
  "account-and-settings",
  "Change your country, currency or language",
  "Update where you shop from and how prices show.",
  [
   "Go to Settings and open Profile. Choose your country, currency and language and save.",
   "You can also switch the currency you see prices in from the globe icon in the header. Converted prices are estimates and the final amount is shown at checkout."
  ]
 ],
 [
  "secure-your-account",
  "account-and-settings",
  "Keep your account secure",
  "Passwords, two-step verification and your PIN.",
  [
   "- Use a long, unique password and turn on two-step verification in Settings.",
   "- Never share your password or wallet PIN. We will never ask for them.",
   "- Only pay and chat inside Tòrkárà.",
   "- If you see activity you do not recognise, change your password and contact support straight away."
  ]
 ],
 [
  "notifications-and-messages",
  "account-and-settings",
  "Notifications and messages",
  "The bell and your inbox.",
  [
   "The bell in your dashboard shows new offers, orders, wallet activity and messages. Open it for the latest items, or choose View all notifications.",
   "Chats with sellers and distributors live in Messages in your dashboard, including offer cards you can accept or counter. Choose which alerts you receive in Settings."
  ]
 ],
 [
  "close-your-account",
  "account-and-settings",
  "Close your account",
  "What to do first.",
  [
   "Before closing, finish or cancel open orders, resolve any returns or disputes and withdraw your wallet balance to a saved account. Then contact support to close your account. We keep records we are required to keep by law."
  ]
 ],
 [
  "find-the-right-part",
  "buying-guides",
  "How to find the right part for your vehicle",
  "Use your vehicle details and the part number.",
  [
   "1. Save your vehicle in My garage, or use Shop by vehicle: choose the type, make, model and year (from 2000 to now).",
   "2. Find the part number on the old part, in your owner’s manual or from your VIN.",
   "3. Compare the part number on the listing. Listings show the vehicles a part fits and a VIN match.",
   "4. If you are unsure, message the seller before you buy and give your VIN.",
   "Always check fitment again when the part arrives, before you confirm it."
  ]
 ],
 [
  "new-or-tokunbo",
  "buying-guides",
  "New and Tokunbo (Used) parts",
  "What the two conditions mean.",
  [
   "- New: unused, in original or manufacturer packaging.",
   "- Tokunbo (Used): previously fitted to another vehicle. Check the photos and condition notes carefully before you buy.",
   "Sellers must label the condition honestly. Report any listing that sells a used part as new."
  ]
 ],
 [
  "spot-counterfeit-parts",
  "buying-guides",
  "How to spot counterfeit parts",
  "Warning signs and what to do.",
  [
   "- The price is far below every other seller.",
   "- Packaging has spelling mistakes, blurry logos or no batch or serial number.",
   "- The seller will not give the part number or real photos.",
   "- The part feels light, rough or badly finished.",
   "Buy from sellers with a blue or gold tick and good reviews, keep payment inside Tòrkárà, and report suspected counterfeits from the listing. Counterfeit parts are covered by Buyer Protection."
  ]
 ],
 [
  "brake-pads-buying-guide",
  "buying-guides",
  "Brake pads buying guide",
  "Choose the right pads for your driving.",
  [
   "Brake pads are a safety part. Match them exactly to your vehicle make, model, year and axle (front or rear).",
   "- Ceramic pads are quiet and clean, good for daily driving.",
   "- Semi-metallic pads bite harder and handle heat, good for heavy loads.",
   "- Replace pads in axle sets, and check discs for wear at the same time.",
   "Use a reputable brand and have brakes fitted by a qualified mechanic."
  ]
 ],
 [
  "oil-and-filters-guide",
  "buying-guides",
  "Oil, oil filters and air filters",
  "Pick the right grade and replace on time.",
  [
   "Use the oil grade and specification in your owner’s manual. The wrong grade can harm the engine.",
   "Change the oil filter with every oil change, and replace the air filter at the interval your manufacturer recommends, sooner in dusty conditions. Always check the part number against your engine."
  ]
 ],
 [
  "safety-parts-and-used-parts",
  "buying-guides",
  "Safety parts and used parts",
  "Parts you should buy new and have fitted properly.",
  [
   "Do not buy used or repaired safety-critical parts such as airbags and seat belt components. They are restricted on Tòrkárà. Buy brakes, tyres, steering and suspension parts new from a trusted seller and have them fitted by a qualified mechanic.",
   "If you are not sure a part is safe or legal for road use where you live, ask the seller and a mechanic before you buy."
  ]
 ],
 [
  "kyb-kyc-requirements-by-country",
  "selling-on-torkara",
  "KYB and KYC requirements by country",
  "The business documents and owner ID we ask for in each country we serve.",
  [
   "Every country has its own business registry, tax number and ID rules, so the documents we ask for depend on the country where your business is registered. You see the right list as soon as you pick your country during registration. Last reviewed October 2026; requirements can change.",
   "KYB means verifying your business. KYC means verifying the owner. In every country the owner also provides a selfie for the identity check and proof of address not older than 3 months.",
   "## Nigeria",
   "Registry: Corporate Affairs Commission (CAC).",
   "- CAC certificate of incorporation (registered companies)",
   "- CAC business name registration certificate (business names and sole traders)",
   "- Particulars of directors (CAC 7) (registered companies)",
   "- Tax Identification Number (TIN) certificate",
   "- Memorandum and articles of association (registered companies) (if you have one)",
   "- Owner ID, one of: National Identification Number (NIN) slip or ID card; International passport; Driver’s licence; Permanent voter’s card",
   "- Bank Verification Number (BVN) of the owner or a director",
   "- Proof of business address",
   "## Ghana",
   "Registry: Registrar General’s Department (RGD).",
   "- Certificate of incorporation (registered companies)",
   "- Certificate to commence business (registered companies)",
   "- Certificate of registration of business name (business names and sole traders)",
   "- Tax Identification Number (GRA TIN) certificate",
   "- Business operating permit (Metropolitan, Municipal or District Assembly)",
   "- Owner ID, one of: Ghana Card; Passport; Driver’s licence",
   "- GhanaPost digital address for the business",
   "## Kenya",
   "Registry: Business Registration Service (BRS).",
   "- Certificate of incorporation (registered companies)",
   "- Business name registration certificate (business names and sole traders)",
   "- CR12 (current list of directors) (registered companies)",
   "- KRA PIN certificate",
   "- Single business permit (county government)",
   "- Owner ID, one of: Kenyan national ID; Passport; Alien ID (resident foreigners)",
   "- KRA PIN of each director or the owner",
   "## South Africa",
   "Registry: Companies and Intellectual Property Commission (CIPC).",
   "- CIPC registration certificate (CoR14.3) (registered companies)",
   "- Proof of registration or trading name (business names and sole traders)",
   "- Directors’ disclosure (CoR39) (registered companies)",
   "- SARS income tax reference letter",
   "- VAT registration certificate (if registered) (if you have one)",
   "- Owner ID, one of: South African ID (smart card or green barcoded); Passport and valid visa or permit; Driver’s licence",
   "- Proof of business address not older than 3 months (FICA)",
   "## Egypt",
   "Registry: Commercial Registry (Ministry of Supply and Internal Trade) and GAFI for companies.",
   "- Commercial register extract (السجل التجاري)",
   "- Tax card with tax registration number (Egyptian Tax Authority)",
   "- Shop or trade licence from the local authority",
   "- Importers’ register entry (if you import parts) (if you have one)",
   "- Owner ID, one of: Egyptian national ID; Passport",
   "- Proof of business address",
   "## Ethiopia",
   "Registry: Ministry of Trade and Regional Integration and regional trade bureaus.",
   "- Valid trade (business) licence, renewed for the current year",
   "- Commercial registration certificate",
   "- Tax Identification Number (TIN) certificate",
   "- Memorandum of association (registered companies) (if you have one)",
   "- Owner ID, one of: Fayda national ID; Kebele ID; Passport; Driver’s licence",
   "- Proof of business address",
   "## Tanzania",
   "Registry: Business Registrations and Licensing Agency (BRELA).",
   "- Certificate of incorporation (registered companies)",
   "- Business name registration certificate (business names and sole traders)",
   "- Taxpayer Identification Number (TRA TIN) certificate",
   "- Business licence from the local authority",
   "- Owner ID, one of: NIDA national ID; Passport; Driver’s licence; Voter’s ID",
   "- Proof of business address",
   "## Uganda",
   "Registry: Uganda Registration Services Bureau (URSB).",
   "- Certificate of incorporation (registered companies)",
   "- Certificate of registration of business name (business names and sole traders)",
   "- Tax Identification Number (URA TIN) certificate",
   "- Trading licence from the local authority",
   "- Owner ID, one of: National ID (NIRA); Passport",
   "- Proof of business address",
   "## Rwanda",
   "Registry: Rwanda Development Board (RDB).",
   "- RDB certificate of registration",
   "- Tax Identification Number (RRA TIN) certificate",
   "- Articles of association (registered companies) (if you have one)",
   "- Owner ID, one of: Rwandan national ID; Passport; Residence permit (foreign owners)",
   "- Proof of business address",
   "## Côte d’Ivoire",
   "Registry: Centre de Formalités des Entreprises (CEPICI), RCCM.",
   "- Extrait du RCCM (commercial register extract)",
   "- Numéro de Compte Contribuable (NCC) attestation, Direction Générale des Impôts",
   "- Statuts (articles of association) (registered companies)",
   "- Owner ID, one of: Carte Nationale d’Identité (CNI); Passport; Carte de séjour (resident foreigners)",
   "- Proof of business address",
   "## Senegal",
   "Registry: Registre du Commerce et du Crédit Mobilier (RCCM).",
   "- Extrait du RCCM (commercial register extract)",
   "- NINEA registration (ANSD) and tax identification",
   "- Statuts (articles of association) (registered companies)",
   "- Owner ID, one of: Carte d’identité biométrique (CNI); Passport",
   "- Proof of business address",
   "## Cameroon",
   "Registry: Centre de Formalités de Création d’Entreprises (CFCE), RCCM.",
   "- Extrait du RCCM (commercial register extract)",
   "- Numéro d’Identifiant Unique (NIU) attestation",
   "- Patente (business licence)",
   "- Statuts (articles of association) (registered companies)",
   "- Owner ID, one of: Carte Nationale d’Identité (CNI); Passport",
   "- Proof of business address",
   "## Morocco",
   "Registry: Registre du Commerce (commercial court) and OMPIC.",
   "- Extrait du registre du commerce (modèle J)",
   "- Identifiant Commun de l’Entreprise (ICE) certificate",
   "- Identifiant Fiscal (IF) attestation",
   "- Patente or taxe professionnelle certificate",
   "- Owner ID, one of: Carte d’Identité Nationale (CIN); Passport",
   "- Proof of business address",
   "## Algeria",
   "Registry: Centre National du Registre du Commerce (CNRC).",
   "- Extrait du registre du commerce",
   "- Numéro d’Identification Fiscale (NIF) card",
   "- Numéro d’Identification Statistique (NIS) (if you have one)",
   "- Statuts (articles of association) (registered companies)",
   "- Owner ID, one of: Carte d’identité nationale biométrique; Passport",
   "- Proof of business address",
   "## Tunisia",
   "Registry: Registre National des Entreprises (RNE).",
   "- Extrait du RNE (national business register extract)",
   "- Matricule fiscal (tax identification) certificate",
   "- Statuts (articles of association) (registered companies)",
   "- Owner ID, one of: Carte d’Identité Nationale (CIN); Passport",
   "- Proof of business address",
   "## Angola",
   "Registry: Guiché Único da Empresa (GUE) and Conservatória do Registo Comercial.",
   "- Certidão de registo comercial (commercial registration certificate)",
   "- Número de Identificação Fiscal (NIF) card, AGT",
   "- Alvará comercial (commercial licence)",
   "- Owner ID, one of: Bilhete de Identidade (BI); Passport",
   "- Proof of business address",
   "## Zambia",
   "Registry: Patents and Companies Registration Agency (PACRA).",
   "- Certificate of incorporation (registered companies)",
   "- Business name registration certificate (business names and sole traders)",
   "- Taxpayer Identification Number (ZRA TPIN) certificate",
   "- Business licence from the local council",
   "- Owner ID, one of: National Registration Card (NRC); Passport",
   "- Proof of business address",
   "## Zimbabwe",
   "Registry: Deeds and Companies Registry (Registrar of Companies).",
   "- Certificate of incorporation (registered companies)",
   "- Registered trade name certificate (business names and sole traders)",
   "- ZIMRA Business Partner (BP) number and tax registration",
   "- Trade licence from the local authority",
   "- Owner ID, one of: Zimbabwean national ID; Passport",
   "- Proof of business address",
   "## Mozambique",
   "Registry: Conservatória do Registo das Entidades Legais (CREL) and Balcão de Atendimento Único (BAU).",
   "- Certidão de registo comercial (commercial registration certificate)",
   "- Publication in the Boletim da República (registered companies)",
   "- NUIT (tax identification) certificate",
   "- Alvará (business licence)",
   "- Owner ID, one of: Bilhete de Identidade (BI); DIRE (resident foreigners); Passport",
   "- Proof of business address",
   "## Botswana",
   "Registry: Companies and Intellectual Property Authority (CIPA).",
   "- Certificate of incorporation (registered companies)",
   "- Business name registration certificate (business names and sole traders)",
   "- Tax Identification Number (BURS TIN) certificate",
   "- Trading licence from the local authority",
   "- Owner ID, one of: Omang (national ID); Passport",
   "- Proof of business address",
   "Distributors also provide an import or wholesale licence, or authorised-dealer or supplier agreements."
  ]
 ]
] as unknown as readonly HelpArticle[];
export const POPULAR_ARTICLES: readonly string[] = [
 "how-shield-works",
 "create-or-reset-your-pin",
 "request-a-return-or-refund",
 "withdraw-money",
 "open-a-seller-account",
 "how-offers-work"
];
export const TOPIC_ICONS: Record<string, string> = {'orders-and-delivery':'truck','offers-and-bulk-quotes':'tag','wallet-and-pin':'wallet','returns-and-refunds':'rotate','selling-on-torkara':'store','account-and-settings':'settings','buying-guides':'book'};
