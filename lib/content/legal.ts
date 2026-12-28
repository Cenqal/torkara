export type LegalSection = readonly [heading: string, summary: string, paragraphs: readonly string[]];
export type LegalDoc = readonly [title: string, intro: string, sections: readonly LegalSection[]];
export const LEGAL_UPDATED = "25 December 2026";
export const LEGAL: Record<string, LegalDoc> = {
 "terms": [
  "Terms of Use",
  "These Terms of Use govern your access to and use of the Tòrkárà marketplace. Please read them carefully.",
  [
   [
    "About Tòrkárà and these Terms",
    "We run a marketplace. Sellers sell the parts, not us.",
    [
     "Tòrkárà is operated by Cenqal Limited, the parent company of Tòrkárà (“we”, “us”, “Tòrkárà”). We provide an online marketplace that connects buyers with independent merchants and distributors (“Sellers”) who sell spare parts for cars and motorcycles.",
     "Unless a listing clearly says otherwise, Tòrkárà is not the seller of the parts listed. When you buy a part, the contract of sale is between you and the Seller. We provide the platform, the Tòrkárà Wallet, Tòrkárà Shield protected payments, messaging and dispute tools.",
     "These Terms, together with our Privacy Policy, Cookie Policy, Wallet and Shield Terms, Buyer Protection and Returns policy and Prohibited and Counterfeit Items policy, form the agreement between you and us. Sellers also agree to the Seller Agreement. By creating an account or using Tòrkárà, you accept these documents."
    ]
   ],
   [
    "Delivery and return delivery",
    "Delivery is by GIG Logistics. Whoever makes the mistake pays to send the part back.",
    [
     "Delivery responsibility: Merchants and distributors prepare the products purchased from their stores for collection by GIG Logistics, which delivers them to Buyers.",
     "Delivery: Delivery is provided by GIG Logistics. The delivery charge for each merchant’s shipment is calculated by GIG Logistics from the merchant’s pickup address, the destination and the parcel measurements, and is shown at checkout and paid with the order. They are separate from the product payment protected by Tòrkárà Shield. Delivery dates are estimates, not guarantees. Delivery progress for an order can be viewed by anyone who has the order number on the Order Tracking page. That page shows delivery progress only, not account, payment or contact details.",
     "Fitment period: The five-day Tòrkárà Shield fitment period starts only after delivery is confirmed. If the Buyer takes no action and there is no active dispute, payment is released automatically when the five days end.",
     "Return delivery responsibility: When a return is necessary because of a mistake, the party responsible for that mistake bears the cost of returning the product.",
     "The Seller pays return delivery where the Seller supplied the wrong part, or gave incorrect compatibility information.",
     "The Buyer pays return delivery where the Buyer ordered the wrong part, or gave incorrect vehicle information."
    ]
   ],
   [
    "Eligibility and accounts",
    "You need an account to buy, sell or use a dashboard.",
    [
     "You must be at least 18 years old to use Tòrkárà. By creating an account, buying, selling or otherwise using the platform, you confirm that you are 18 or older. We may close an account if we find that the person using it is under 18. If you sign up for a business, you confirm you have authority to bind that business.",
     "There are three types of account: Buyer, Merchant and Distributor. Dashboards, the Tòrkárà Wallet, messages and orders are available only to registered and signed-in accounts and only for the account type you signed up with.",
     "You must give accurate information when you sign up and keep it up to date, including your country, address and contact details. You may hold one account per person or business unless we agree otherwise.",
     "Keep your password and wallet PIN secret. You are responsible for activity on your account. Tell us immediately at support@torkara.com if you think someone else has used your account or PIN."
    ]
   ],
   [
    "Your data and identity verification",
    "Why we collect your data and how we use it.",
    [
     "We collect the personal information we need to run Tòrkárà: your account details, your address and, for individual accounts, your National Identification Number (NIN) if you choose to verify your identity in Settings.",
     "We collect and use this information for safety and to reduce fraud, so that buying on Tòrkárà is safer and your experience is better. For example, it helps us confirm that real people are behind accounts, protect you and other users from fake accounts, stolen identities and payment fraud, and review problems with orders quickly.",
     "To verify you, we ask for your full 11-digit NIN. We do not show your NIN to other users, and we use it only for identity verification, safety and fraud prevention. On your own screen we show only the last 4 digits. Merchants and distributors are verified through the business verification process in their Seller Center instead.",
     "We handle your personal information in line with the Nigeria Data Protection Act 2023. Our Privacy Policy explains what we collect, our lawful basis for each use, who we share it with, how long we keep it, your rights and how to complain to the Nigeria Data Protection Commission. Our Cookie Policy explains how you choose which optional cookies to allow.",
     "We do not sell your personal information. For any privacy question, contact privacy@torkara.com."
    ]
   ],
   [
    "Buying parts",
    "Check the part number and fitment before you buy.",
    [
     "Listings are created by Sellers. Sellers are responsible for the accuracy of listing information, including part numbers, vehicle fitment, condition (New or Tokunbo (Used)), brand and price.",
     "You are responsible for checking that a part suits your vehicle, for example by comparing the part number or using the VIN match tool. Fitment information we show is a guide provided by Sellers and data sources and is not a guarantee.",
     "Prices are shown in the currency you select. Where we convert prices, the converted amount is an estimate and the final amount is shown before you pay. Taxes, import duties and customs charges may apply to cross-border orders and are your responsibility unless the listing states otherwise.",
     "An order is placed when you pay and we confirm it. The Seller then prepares and ships the order."
    ]
   ],
   [
    "Offers, counter-offers and bulk quotes",
    "Offers and quotes are agreements with the seller.",
    [
     "Some listings are sold by negotiation only. You can send a price offer on those listings. The Seller may accept, decline or send a counter-offer. An offer or counter-offer lapses if it is not answered before the expiry time shown or if the other party withdraws it.",
     "When an offer or counter-offer is accepted, the agreed price is applied to your cart for that product and quantity. The agreement is completed only when you pay.",
     "Distributors may sell products by bulk quote. A quote is valid for the period stated in it. A quote does not oblige either party until an order is placed and paid.",
     "Chats and quotes must be used for the product being discussed. You must not use messages to arrange payment or delivery outside Tòrkárà for orders that started on Tòrkárà."
    ]
   ],
   [
    "Wallet, payments and PIN",
    "Pay from your wallet with your 4-digit PIN.",
    [
     "Payments for orders are made from your Tòrkárà Wallet. You can deposit money into your wallet and withdraw it as described in the Wallet and Shield Terms.",
     "Every wallet payment and withdrawal requires your 4-digit PIN. Keep it private and do not share it. We will never ask for your PIN."
    ]
   ],
   [
    "Fees and seller commission",
    "Buyers pay the price shown. Sellers pay a commission on each sale.",
    [
     "As a buyer you pay the price shown at checkout plus any delivery charge and applicable tax, both shown before you pay. We do not add a commission or service fee to your price.",
     "Sellers pay Tòrkárà a commission on each completed sale, at the rate shown on the Seller Fees page. It is calculated on the item price, excluding delivery and taxes, and is deducted automatically from the seller’s proceeds when the order is released. No commission is taken on an order that is refunded or cancelled.",
     "Tòrkárà’s own services to sellers, such as commission and advertising, are charged before VAT, and VAT on them is shown separately. VAT is a government tax, not a Tòrkárà fee. The full list of seller charges, including the commission, is on the Seller Fees page and in the Seller Agreement."
    ]
   ],
   [
    "Tòrkárà Shield, delivery and fitment",
    "Your payment is protected until the part arrives and fits, up to 5 days.",
    [
     "When you pay, the money is protected by Tòrkárà Shield and is not available to the Seller yet.",
     "The Seller marks the order as shipped and later confirms delivery once you have successfully received the package.",
     "After delivery is confirmed you have 5 days to confirm that the part fits or to ask for a return or refund. If you confirm fitment, the money is released to the Seller, less Tòrkárà’s commission, which is taken from the Seller’s proceeds and not from you. If you do nothing, the money is released to the Seller when the 5 days end.",
     "If you request a return or refund within the 5 days, the payment stays protected while the request is handled under our Buyer Protection and Returns policy."
    ]
   ],
   [
    "Returns and refunds",
    "You can ask for a return or refund after delivery.",
    [
     "You can request a return or refund after delivery from your dashboard if the part does not fit, is the wrong part, arrived damaged, is not as described or is counterfeit. The process and limits are set out in the Buyer Protection and Returns policy.",
     "You can also report order problems, such as an item not received, through Disputes. The Seller is given the chance to respond, and Tòrkárà reviews the case and communicates its decision. The payment stays protected by Tòrkárà Shield while a case is open.",
     "Nothing in these Terms limits any rights you have under consumer protection law that cannot be excluded."
    ]
   ],
   [
    "Content, reviews and conduct",
    "Be honest and respectful. No fake reviews.",
    [
     "You are responsible for the content you post, including listings, messages, reviews and images. You must have the right to post it. You give us a non-exclusive, worldwide licence to host, display and distribute that content on Tòrkárà and in our promotions of the marketplace.",
     "Reviews must reflect real experience of a real purchase. You must not post fake, paid or misleading reviews or reviews about your own business.",
     "We may remove content or restrict features if we reasonably believe it breaks these Terms or the law."
    ]
   ],
   [
    "Prohibited use",
    "No fraud, counterfeits or taking deals off the platform.",
    [
     "You must not: use Tòrkárà for anything unlawful; list or buy items covered by our Prohibited and Counterfeit Items policy; commit fraud or misuse another person’s account, payment method or wallet; avoid fees or Shield protection by moving a transaction outside Tòrkárà; interfere with the platform, scrape it or attempt to access it without permission; send malicious code; harass other users; or manipulate offers, ratings or reviews."
    ]
   ],
   [
    "Advertising and sponsored content",
    "Ads are labelled Sponsored.",
    [
     "Third-party banners and promotions are labelled “Sponsored”. Advertisers are responsible for their advertising content and must follow our advertising rules. We may refuse or remove any advertisement."
    ]
   ],
   [
    "Intellectual property",
    "Our brand and platform belong to us.",
    [
     "The Tòrkárà name, logo, design and software are owned by us or our licensors. You may not copy or use them without our written permission. Brand names and logos shown in listings belong to their owners and are used only to identify products."
    ]
   ],
   [
    "Suspension and termination",
    "We can pause accounts that break the rules.",
    [
     "You may close your account at any time after your open orders, disputes and wallet balance are settled.",
     "We may suspend or close an account, remove listings or pause payments where we reasonably believe there is fraud, a breach of these Terms or the law, a security risk, or where we are required to by law or by a regulator. Where possible we will tell you why."
    ]
   ],
   [
    "Disclaimers and limits of liability",
    "We are responsible for our platform, not for sellers’ goods.",
    [
     "Tòrkárà is provided “as is” and “as available”. To the extent the law allows, we do not guarantee that the platform will be uninterrupted or error-free, and we are not responsible for the acts, goods or listings of Sellers, couriers or other third parties.",
     "To the extent the law allows, our total liability to you for any claim arising from your use of Tòrkárà is limited to the greater of the fees you paid to us in the 12 months before the claim and the value of the order the claim relates to.",
     "Nothing in these Terms excludes or limits liability for death or personal injury caused by negligence, for fraud or fraudulent misrepresentation, or for anything else that cannot be excluded by law."
    ]
   ],
   [
    "Disputes and governing law",
    "Contact us first. These Terms follow the laws of Nigeria.",
    [
     "If you have a problem with an order, first use the messages and return tools in your dashboard. If it is not resolved, contact support@torkara.com and we will review it.",
     "These Terms are governed by the laws of Nigeria, and disputes are subject to the courts of Nigeria. If you are a consumer, you also keep the protection of the mandatory laws of the country where you live and any right to bring a claim in your local courts."
    ]
   ],
   [
    "Changes and contact",
    "We will tell you about important changes.",
    [
     "We may update these Terms. We will tell you about material changes before they take effect, for example by notice on the platform or by email. If you keep using Tòrkárà after the change date, you accept the updated Terms.",
     "Contact us at terms@torkara.com. For legal notices to Cenqal Limited, the owner of Tòrkárà, write to legal@cenqal.com or compliance@cenqal.com."
    ]
   ]
  ]
 ],
 "privacy": [
  "Privacy Policy",
  "This policy explains, in plain language, what personal information Tòrkárà collects, why we collect it, how we use and protect it, and the rights you have under the Nigeria Data Protection Act 2023.",
  [
   [
    "Who we are",
    "Cenqal Limited is responsible for your data.",
    [
     "Tòrkárà is a marketplace owned and operated by Cenqal Limited (“Cenqal”, “we”, “us”). For the personal information described in this policy, Cenqal is the data controller. That means we decide why and how your information is used.",
     "We process personal information in line with the Nigeria Data Protection Act 2023 (the “NDPA”) and the General Application and Implementation Directive 2025 issued by the Nigeria Data Protection Commission (the “NDPC”).",
     "Our data protection officer and privacy team look after privacy questions and rights requests. You can reach them at privacy@torkara.com. For legal notices to Cenqal Limited, write to legal@cenqal.com or compliance@cenqal.com."
    ]
   ],
   [
    "The principles we follow",
    "How we handle your information, every time.",
    [
     "We use your information fairly, lawfully and openly, and we tell you what we are doing with it.",
     "We collect it for specific, stated purposes and do not use it in ways that do not fit those purposes.",
     "We collect only what we need, keep it accurate, and keep it only for as long as we have a good reason to.",
     "We protect it with appropriate security, and we take responsibility for being able to show how we comply."
    ]
   ],
   [
    "Information we collect",
    "What we collect, and where it comes from.",
    [
     "Information you give us. Account details (name, email address, phone number, password, account type, country, city, postal code, language and currency); delivery and business addresses; messages, reviews and support requests; and anything you submit in a dispute, including descriptions, photos and documents.",
     "Identity verification information. For individual accounts, if you verify your identity in Settings, your National Identification Number (NIN) and the date you verified it. Merchants and distributors provide business verification (KYB) information instead: business name, registration documents, owner identification, proof of address, store photos and payout details.",
     "Transaction and wallet information. Orders, offers, quotes, deposits, withdrawals, wallet balance, saved withdrawal account details and payment details handled by our payment partners. Your wallet PIN is kept only in a protected form that we cannot read.",
     "Delivery and tracking information. Shipment references, waybill numbers and delivery status updates from our delivery partner. Anyone who has an order number can see delivery progress on the Order Tracking page. That page shows the order, shipment, merchant, delivery method and delivery area. It does not show buyer contact or payment details.",
     "Vehicle information you choose to save, such as make, model, year and VIN, and fault codes shared with diagnostic partners with your permission.",
     "Technical information collected automatically. Device and browser type, IP address, pages viewed and actions taken, gathered through cookies and similar technologies. Optional cookies are used only if you allow them, as explained in our Cookie Policy.",
     "Information from others. Verification providers, payment and bank partners, our delivery partner, and other users (for example, a seller’s response to a dispute) may give us information that relates to you."
    ]
   ],
   [
    "Why we use your information, and our lawful basis",
    "Every use has a reason the law recognises.",
    [
     "To provide the marketplace and perform our contract with you. We create and manage your account, process orders, offers and quotes, run the Tòrkárà Wallet and Tòrkárà Shield, enable messaging, deliver orders and give customer support. Lawful basis: contract.",
     "To keep Tòrkárà safe and reduce fraud. We use account, device and transaction information, and identity or business verification, to confirm that real people and businesses are behind accounts and to protect you and others from fake accounts, stolen identities and payment fraud. This also helps make buying on Tòrkárà better for you. Lawful basis: our legitimate interests in security and fraud prevention, and our legal obligations. Where a check needs your consent, we ask for it.",
     "To meet legal obligations. Examples include anti-money laundering and sanctions checks, tax and accounting records, and responding to lawful requests from authorities. Lawful basis: legal obligation.",
     "To resolve disputes. We use order, delivery and Disputes information to review problems and decide outcomes. Lawful basis: contract and our legitimate interests.",
     "To improve and personalise the platform, for example by remembering your country and currency. Lawful basis: our legitimate interests for essential features, and your consent for optional preference and analytics cookies.",
     "To send service messages about your orders, security and account. Lawful basis: contract and our legitimate interests.",
     "To send marketing, and to measure advertising. We do this only where you have agreed, or where the law otherwise allows, and you can opt out at any time. Lawful basis: consent.",
     "Where we rely on legitimate interests, we weigh them against your rights and freedoms and do not rely on them where your interests override ours."
    ]
   ],
   [
    "Your NIN",
    "Why we ask, and how we handle it.",
    [
     "Verifying your NIN is how an individual account confirms who they are. We ask for your full 11-digit NIN so that your identity can be checked.",
     "We use your NIN only for identity verification, safety and fraud prevention, so that buying on Tòrkárà is safer and your experience is better. We do not use it for marketing and we do not show it to other users. On your own screen we show only its last 4 digits.",
     "You choose when to verify your identity, in Settings."
    ]
   ],
   [
    "Consent",
    "You are always in control of what depends on consent.",
    [
     "Where we rely on your consent, it is freely given, specific, informed and clear. We do not pre-select consent boxes, and refusing is as easy as agreeing.",
     "You can withdraw consent at any time, for example through Cookie settings in the footer or by contacting privacy@torkara.com. Withdrawing does not affect processing that happened before you withdrew."
    ]
   ],
   [
    "Who we share information with",
    "Only as needed to run your order and meet the law.",
    [
     "Buyers and sellers see the information needed to complete an order, such as name, delivery address and contact details, and the content of messages and reviews. A seller involved in a dispute can see the report and evidence you submit.",
     "GIG Logistics, our delivery partner, receives the delivery details needed to collect and deliver orders.",
     "Payment, wallet and bank partners process deposits, payments and withdrawals. Verification providers help us check identities and businesses.",
     "Service providers that host our systems, send messages or provide analytics act only on our instructions and under written agreements that require them to protect your information.",
     "Advertising partners receive data only if you consent to marketing cookies.",
     "Authorities, regulators and professional advisers, where the law requires it or to protect rights and safety. If we ever sell or restructure our business, the buyer may receive your information, and it will remain protected by this policy.",
     "We do not sell your personal information."
    ]
   ],
   [
    "Transfers outside Nigeria",
    "Your data stays protected wherever it goes.",
    [
     "Some of our service providers, or the people you deal with, may be outside Nigeria. We transfer personal information out of Nigeria only where the country or organisation receiving it gives your information an adequate level of protection, or where we have appropriate safeguards in place, such as binding contractual clauses. In limited cases we may rely on your consent or on what is necessary to carry out a contract with you.",
     "You can ask us for details of the safeguards we use by contacting privacy@torkara.com."
    ]
   ],
   [
    "How long we keep information",
    "Only as long as there is a good reason.",
    [
     "We keep personal information for as long as your account is active and for as long as we need it for the purposes in this policy. After that we keep some records for the periods the law requires, for example for tax, anti-money laundering and dispute purposes.",
     "When we no longer need information, we delete it or anonymise it so that it can no longer identify you.",
     "If you close your account, we delete or anonymise what we no longer need, and keep only what we must keep by law or to deal with a claim."
    ]
   ],
   [
    "Your rights",
    "What you can ask us to do.",
    [
     "Under the NDPA you have the right to: be told how your information is used; access your information; have it corrected; have it deleted; restrict how we use it; object to processing, including direct marketing; receive a portable copy; withdraw consent; and not be subject to a decision based only on automated processing that has legal or similarly significant effects on you.",
     "To use a right, contact privacy@torkara.com. We may need to check your identity first, to make sure we do not give your information to the wrong person. We respond without undue delay and within one month, and we do not charge a fee unless a request is clearly unfounded or excessive.",
     "Some rights have limits. For example, we may need to keep certain records for legal reasons, and we will explain this if it applies.",
     "If you are not satisfied with how we have handled your information, please tell us first so we can put it right. You also have the right to complain to the Nigeria Data Protection Commission at ndpc.gov.ng."
    ]
   ],
   [
    "Security and data breaches",
    "How we protect your information.",
    [
     "We use technical and organisational measures to protect personal information, including encryption in transit, restricted access to verification documents, and protected storage of PINs and passwords. No system is completely secure, so please protect your sign-in details and wallet PIN.",
     "If a personal data breach is likely to put your rights and freedoms at risk, we will notify the Nigeria Data Protection Commission within 72 hours of becoming aware of it. Where the risk to you is high, we will also tell you without undue delay, explain what happened and what you can do."
    ]
   ],
   [
    "Children",
    "Tòrkárà is for adults.",
    [
     "Tòrkárà is intended only for people who are 18 or older. We do not knowingly collect information from anyone under 18. If you believe a child has given us information, contact privacy@torkara.com and we will delete it."
    ]
   ],
   [
    "Automated checks",
    "A person can always review the result.",
    [
     "We use automated tools to help detect fraud, abuse and sanctions risks. If an automated check leads to a restriction on your account, you can ask a member of our team to review the decision and to hear your side, by contacting support@torkara.com."
    ]
   ],
   [
    "Changes and contact",
    "We will tell you about important changes.",
    [
     "We may update this policy from time to time. We will tell you about material changes before they take effect, and the date at the top shows when it was last updated.",
     "Questions or requests: privacy@torkara.com. For legal matters concerning Cenqal Limited: legal@cenqal.com or compliance@cenqal.com."
    ]
   ]
  ]
 ],
 "cookies": [
  "Cookie Policy",
  "This policy explains how Tòrkárà uses cookies and similar technologies, and how you stay in control of the ones that are optional.",
  [
   [
    "What cookies are",
    "Small files that help the site work.",
    [
     "Cookies are small files stored on your device when you visit a website. Similar technologies, such as local storage, work in the same way. We use the word “cookies” for all of them.",
     "Cenqal Limited, which owns Tòrkárà, decides which cookies are used. Where cookies collect personal information, our Privacy Policy applies too."
    ]
   ],
   [
    "The types we use",
    "Essential, preferences, analytics and marketing.",
    [
     "Essential cookies are needed for Tòrkárà to work: keeping you signed in to your dashboard, remembering your cart, protecting wallet actions and remembering your cookie choices. They are always on, and because the site cannot work without them they do not need your consent.",
     "Preference cookies remember your choices, such as country, currency and language, so you do not have to set them on every visit. They are off unless you allow them.",
     "Analytics cookies help us understand how Tòrkárà is used so we can fix problems and improve it. They are off unless you allow them.",
     "Marketing cookies are used to show relevant offers and to measure advertising. They are off unless you allow them."
    ]
   ],
   [
    "Your choices",
    "Accept all, reject all, or choose.",
    [
     "The first time you visit, you can choose Accept all, Reject all or Choose preferences. Rejecting optional cookies is as easy as accepting them. Nothing optional is switched on before you choose.",
     "In Choose preferences you can switch each optional category on or off and save your choices.",
     "You can change your mind at any time. Select Cookie settings in the footer of any page to review or withdraw your consent. We record your choice and the date so we can show that we respected it.",
     "You can also block or delete cookies in your browser settings. Blocking essential cookies may stop parts of Tòrkárà from working, such as signing in or the cart."
    ]
   ],
   [
    "How long cookies last",
    "From one visit to about a year.",
    [
     "Session cookies are deleted when you close your browser. Persistent cookies stay for a set period, for example up to 12 months for your cookie choices and for your language and currency preferences. We ask for your choice again when this period ends or when we add a new type of cookie."
    ]
   ],
   [
    "Third parties",
    "Partners set only the cookies you allow.",
    [
     "Analytics and advertising providers may set cookies on Tòrkárà only if you allow those categories. Their use of information is governed by their own policies, and we require them to protect it.",
     "If you withdraw consent, we stop setting those cookies and ask the provider to stop collecting."
    ]
   ],
   [
    "Your rights and complaints",
    "Your data protection rights apply to cookie data too.",
    [
     "Cookie data can include personal information such as an IP address or a device identifier. You have the rights described in our Privacy Policy, including the right to withdraw consent and to complain to the Nigeria Data Protection Commission."
    ]
   ],
   [
    "Changes and contact",
    "We will tell you if this changes.",
    [
     "We may update this policy, for example when we add a new type of cookie, and we will ask for your choice again where required. Questions: privacy@torkara.com."
    ]
   ]
  ]
 ],
 "seller-agreement": [
  "Seller Agreement",
  "This agreement applies to merchants and distributors who sell on Tòrkárà. It is in addition to the Terms of Use.",
  [
   [
    "Eligibility and verification",
    "Sellers pass business verification before selling.",
    [
     "To sell on Tòrkárà you must be a business or a person acting in a trade, hold any licences or registrations needed to sell vehicle parts where you operate, and complete our business verification (KYB).",
     "You must provide accurate documents and information, such as business registration, owner identification and proof of address, and tell us promptly if they change. We may request more information at any time and may refuse or remove sellers for any lawful reason."
    ]
   ],
   [
    "Merchant and distributor accounts and ticks",
    "Blue tick for merchants, gold tick for distributors.",
    [
     "Merchants are verified shops, workshops and retailers and receive a blue tick. Distributors are verified wholesale suppliers and receive a gold tick. A tick shows that we verified the business’s registration details. It is not a guarantee of any product or of the seller’s future conduct, and we may remove it."
    ]
   ],
   [
    "Listings and selling modes",
    "Choose fixed price, offers only or bulk quote for each product.",
    [
     "You choose how each product is sold: fixed price with add to cart; negotiable by offers only; or bulk quote by chat. A product has one selling mode at a time.",
     "Listings must be accurate and complete: correct part number, fitment, condition (New or Tokunbo (Used)), brand, price, stock, images and measurements. Genuine and aftermarket parts must be labelled honestly.",
     "You must keep stock and prices up to date and honour the price shown or the price you have agreed in an accepted offer or quote.",
     "You must not list items prohibited by our Prohibited and Counterfeit Items policy."
    ]
   ],
   [
    "Offers and quotes",
    "Answer offers promptly and keep your word.",
    [
     "You may accept, decline or counter offers. An offer you accept, or a counter-offer the buyer accepts, is binding for the product and quantity agreed once the buyer pays. Bulk quotes remain valid for the period you state.",
     "You may set rules, such as automatically accepting offers above a price, and you remain responsible for outcomes of those rules."
    ]
   ],
   [
    "Orders and fulfilment",
    "Ship on time and confirm delivery honestly.",
    [
     "When an order is paid, you must pack it to the measurements stated in your listing and have it ready for GIG Logistics pickup promptly.",
     "You must enter accurate weight and package measurements for every product. Wrong measurements can change the delivery charge and may be corrected by Tòrkárà.",
     "Pack goods properly and send what was ordered. You are responsible for compliance with export, import and customs rules for goods you ship."
    ]
   ],
   [
    "Returns, refunds and disputes",
    "Handle return requests fairly and quickly.",
    [
     "Buyers may request a return or refund within 5 days of confirmed delivery under the Buyer Protection and Returns policy. You must respond to requests within the time shown. You may approve or dispute a request and provide evidence.",
     "If a request is approved, or we decide it in the buyer’s favour, the refund is paid from the protected funds or from your wallet. You are responsible for return costs where the part was not as described, was the wrong part or was damaged in transit."
    ]
   ],
   [
    "Fees and taxes",
    "Tòrkárà charges a commission on each completed sale.",
    [
     "Once your business is verified you can open your storefront, list products and manage your store.",
     "Tòrkárà takes a commission on each completed sale at the rate shown on the Seller fees page. It is calculated on the item price, excluding delivery and taxes, and is deducted automatically from your proceeds when the order is released. No commission is taken on an order that is refunded. You authorise Tòrkárà to make this deduction. The rate applying to an order is the rate in force when the order is placed, and we will tell you before a new rate takes effect.",
     "Advertising is optional. You pay for sponsored placements only when you choose to promote your products or store, and you are never required to advertise.",
     "Tòrkárà’s commission and advertising fees are stated before VAT. Where VAT applies to Tòrkárà’s services, it is added at the national rate, shown as a separate line, and deducted from your proceeds (commission) or charged to your wallet (advertising). It is a government tax that Tòrkárà remits, not a Tòrkárà fee or revenue, and it is reversed if the related order or payment is refunded. Separately, if you are VAT-registered, VAT on your parts is paid by the buyer, released to you with your payout, and you are responsible for remitting it. Taxes are set by governments and are not Tòrkárà platform fees.",
     "Tòrkárà has no hidden platform charges. If we introduce a new fee, we will tell you before it takes effect.",
     "You are responsible for your own taxes, including income tax and any sales tax or VAT you must collect and pay."
    ]
   ],
   [
    "Pending balance and payouts",
    "Funds are protected until the buyer confirms or 5 days pass.",
    [
     "The proceeds of an order appear as pending balance in your wallet. They become available when the buyer confirms fitment, or when 5 days have passed after confirmed delivery with no open return request. Tòrkárà’s sales commission is deducted automatically at that point, so the amount that reaches your available balance is the proceeds less commission. Pending balance is shown after commission.",
     "You can withdraw available funds to up to 2 saved withdrawal accounts in your own or your business’s name, using your wallet PIN. Further terms are in the Wallet and Shield Terms.",
     "We may pause, reverse or deduct funds where there is a refund, chargeback, suspected fraud, breach of this agreement or where required by law."
    ]
   ],
   [
    "Advertising",
    "Ads are optional and reviewed.",
    [
     "You may buy advertising placements. Campaigns are reviewed before they go live, are labelled where required, and are paid from your wallet. We may reject or remove any campaign."
    ]
   ],
   [
    "Compliance and product responsibility",
    "You are responsible for what you sell.",
    [
     "You are responsible for the safety, legality, origin and quality of the goods you sell, and for complying with consumer, product safety, intellectual property and customs laws. You must have the right to sell every brand and product you list."
    ]
   ],
   [
    "Data protection",
    "You are responsible for the buyer data you receive.",
    [
     "When a buyer places an order, you receive their name, delivery details and contact information so that you can fulfil it. For that information you are responsible for complying with the Nigeria Data Protection Act 2023.",
     "Use buyers’ personal information only to fulfil the order, handle returns and disputes, and meet your legal obligations. Do not use it for marketing unless the buyer has agreed, do not share or sell it, and do not keep it longer than you need.",
     "Keep it secure and limit access to the people who need it. If you become aware of a breach affecting buyer information, tell us at privacy@torkara.com without delay so that we can meet our own notification duties.",
     "The business verification information you give us is handled as described in our Privacy Policy."
    ]
   ],
   [
    "Suspension and termination",
    "We can pause or close seller accounts that break the rules.",
    [
     "We may suspend or terminate your seller account, remove listings or pause payouts if you breach this agreement or our policies, if there is fraud or a high rate of complaints or returns, or where required by law. You may close your seller account after all orders, disputes and balances are settled."
    ]
   ],
   [
    "Liability and indemnity",
    "You are responsible for your sales.",
    [
     "To the extent the law allows, you will compensate us for losses, claims and costs arising from your listings, goods, breach of this agreement or breach of the law. Our liability to you is limited as set out in the Terms of Use.",
     "This agreement is governed by the laws of Nigeria, and disputes are subject to the courts of Nigeria."
    ]
   ]
  ]
 ],
 "buyer-protection": [
  "Buyer Protection and Returns",
  "This policy explains how your money is protected on Tòrkárà and how to return a part or ask for a refund.",
  [
   [
    "What is protected",
    "Your payment is protected until your part arrives and fits.",
    [
     "When you pay from your Tòrkárà Wallet, your money is protected by Tòrkárà Shield. The Seller does not receive it until you confirm the part fits or the 5-day period after confirmed delivery ends.",
     "Buyer Protection covers orders paid through Tòrkárà. Payments made outside Tòrkárà are not protected."
    ]
   ],
   [
    "How the 5-day window works",
    "After delivery you have 5 days to respond.",
    [
     "GIG Logistics collects and delivers each shipment, and the shipment status updates on your order page. We notify you when it is delivered.",
     "From that point you have 5 days to confirm fitment or to request a return or refund. If you confirm fitment, funds are released to the Seller straight away. If you do not respond, funds are released when the 5 days end.",
     "If you have not received your order, tell us before the Seller’s delivery confirmation or contact support. If delivery was confirmed in error, report it straight away so your payment stays protected."
    ]
   ],
   [
    "Confirming fitment",
    "Confirm only when you are happy.",
    [
     "Check the part against your vehicle before confirming fitment. Confirming fitment releases the money to the Seller and ends your Buyer Protection for that order, except where the part was counterfeit or hidden defects could not reasonably have been found."
    ]
   ],
   [
    "When you can request a return or refund",
    "Wrong, damaged, not as described or counterfeit.",
    [
     "You can request a return or refund within 5 days of confirmed delivery if the part does not fit the vehicle it was described as fitting, is the wrong part, arrived damaged, is not as described, or is counterfeit or falsely labelled.",
     "Change of mind is not covered unless the Seller’s listing offers it or the law gives you that right. Parts that have been installed, modified or damaged by misuse, or where fitment information you provided was wrong, may be refused."
    ]
   ],
   [
    "How to make a request",
    "Open it from your dashboard.",
    [
     "Go to Orders in your dashboard, choose the delivered order and select Request return or refund. Choose the reason and the outcome you want: a refund to your wallet, a replacement part, or return of the part followed by a refund. Add clear photos where possible.",
     "Your payment stays protected while the Seller responds. The Seller has the time shown on your request to approve, offer a different solution or dispute it with evidence."
    ]
   ],
   [
    "Outcomes and refunds",
    "Refunds go to your wallet.",
    [
     "If the Seller approves your request, or we decide it in your favour, the refund is paid to your Tòrkárà Wallet. Where a return is needed, you must send the part back as instructed and refunds are completed when the Seller receives it or the courier confirms delivery to the Seller.",
     "The Seller is responsible for preparing every order placed in their store for GIG Logistics pickup. Return delivery is paid by whoever made the mistake. The Seller pays if they sent the wrong part, gave incorrect compatibility information, or the part was damaged, not as described or counterfeit. You pay if you ordered the wrong part or gave incorrect vehicle information.",
     "You can withdraw refunded money from your wallet to a saved account, subject to the Wallet and Shield Terms."
    ]
   ],
   [
    "If you and the Seller disagree",
    "Our team reviews the evidence.",
    [
     "If you and the Seller cannot agree, we review the order, messages, photos, tracking and other evidence and make a decision. We may pause the release of the funds while we do so. Our decision does not affect any legal rights you have."
    ]
   ],
   [
    "Your legal rights",
    "Your consumer rights still apply.",
    [
     "This policy is in addition to your legal rights as a consumer, which are not affected."
    ]
   ]
  ]
 ],
 "wallet-terms": [
  "Wallet and Shield Terms",
  "These terms explain how the Tòrkárà Wallet and Tòrkárà Shield work. They apply to every buyer, merchant and distributor account.",
  [
   [
    "The Tòrkárà Wallet",
    "A wallet for paying and getting paid on the marketplace.",
    [
     "Every account has a Tòrkárà Wallet that you use to pay for orders, receive sales proceeds, receive refunds and withdraw money. The wallet is not a bank account, does not earn interest and is not covered by a bank deposit guarantee scheme.",
     "Wallet services are provided by us together with our payment partners. You may be asked to accept the partner’s terms."
    ]
   ],
   [
    "Setting up your wallet and PIN",
    "A 4-digit PIN protects every withdrawal and purchase.",
    [
     "You must create a 4-digit wallet PIN and confirm it when you set up your wallet. You need the PIN to pay from your wallet, to withdraw, and to add, change or remove withdrawal accounts.",
     "Choose a PIN that is hard to guess, keep it secret and never share it. We will never ask for it. After repeated wrong PIN attempts we may temporarily lock wallet actions. If you forget your PIN you can reset it after we verify your identity."
    ]
   ],
   [
    "Depositing money",
    "Add money by card, bank transfer or local methods.",
    [
     "You can deposit money using the methods shown for your country. Funds appear in your wallet once the payment is confirmed. Fees, if any, are shown before you confirm.",
     "Others can send money to your wallet using your wallet ID. You are responsible for sharing your wallet ID only with people you trust."
    ]
   ],
   [
    "Tòrkárà Shield and release of funds",
    "Money for an order is protected, then released.",
    [
     "When you pay for an order, the amount is protected by Tòrkárà Shield until delivery is confirmed and the five-day period ends. It is not available to you or the Seller while it is protected.",
     "For the Seller, the amount shows as pending balance. It is released to the Seller’s available balance when the buyer confirms fitment, or when 5 days have passed after confirmed delivery without an open return or refund request.",
     "If a return or refund request is open, the amount stays protected until it is resolved. Funds are then released to the Seller or refunded to the buyer’s wallet according to the outcome."
    ]
   ],
   [
    "Withdrawals and saved accounts",
    "Up to 2 saved accounts, with your PIN.",
    [
     "You can withdraw available wallet money to a bank or payout account that you have saved in Settings. You can save up to 2 withdrawal accounts, and each must be in your own name or your business’s name.",
     "Every withdrawal, and every change to your saved accounts, needs your PIN. We may delay or refuse a withdrawal for security, verification or legal reasons.",
     "Processing times and any withdrawal fee are shown before you confirm. Banks and payment partners may take additional time."
    ]
   ],
   [
    "Fees, currencies and exchange rates",
    "You see fees and rates before you confirm.",
    [
     "We show any fee and any currency conversion before you confirm a deposit, payment or withdrawal. Seller fees are set out in the Seller Agreement and on the Seller Fees page.",
     "Sales commission: when an order is released to a seller, Tòrkárà deducts its commission automatically before the proceeds reach the seller’s available balance. The wallet shows the sale and the commission as separate lines. No commission is taken on refunded or cancelled orders."
    ]
   ],
   [
    "Verification and limits",
    "We may ask you to verify and may set limits.",
    [
     "We may ask you to verify your identity or business and may set limits on deposits, balances and withdrawals, as required by law or for security. Sellers must complete business verification before withdrawing."
    ]
   ],
   [
    "Unauthorised or mistaken transactions",
    "Tell us straight away.",
    [
     "If you see a transaction you did not authorise, or you think a transaction is wrong, contact us at support@torkara.com immediately. We will investigate and, where we find the transaction was unauthorised and you kept your PIN and device secure, we will refund it. You may be responsible for losses if you shared your PIN or acted fraudulently."
    ]
   ],
   [
    "Financial crime and sanctions",
    "We follow the law on money laundering and sanctions.",
    [
     "We must follow anti-money laundering, counter-terrorism financing and sanctions laws. We may pause, refuse or report transactions and may freeze or close wallets where we have reasonable grounds to suspect misuse or where the law requires it."
    ]
   ],
   [
    "Closing your wallet and inactive wallets",
    "Withdraw your money before you close.",
    [
     "You can ask to close your wallet once there are no open orders or disputes. We will pay your remaining available balance to a saved withdrawal account. If a wallet is inactive for a long period we may contact you and, where the law requires, handle unclaimed balances as the law directs."
    ]
   ],
   [
    "Changes and complaints",
    "We will tell you about changes.",
    [
     "We may update these terms and will tell you about material changes before they apply. If you have a complaint about the wallet, contact support@torkara.com. If we cannot resolve it you may have the right to refer it to the relevant financial ombudsman or regulator in your country."
    ]
   ]
  ]
 ],
 "prohibited": [
  "Prohibited and Counterfeit Items",
  "This policy lists what may not be sold or advertised on Tòrkárà and explains how we deal with counterfeit parts and other breaches.",
  [
   [
    "What is not allowed",
    "Counterfeits, stolen goods, and unsafe or illegal items.",
    [
     "You may not list, sell, buy or advertise: counterfeit, replica or unauthorised copies of branded parts that pretend to be genuine; stolen goods or parts with removed, altered or defaced serial numbers or identifiers; parts that are subject to a safety recall or that are unsafe or not permitted for road use where you sell; used or repaired safety-critical parts such as airbags and seat belt components, unless the law allows and the listing states exactly what they are; items that are illegal to sell or ship in the seller’s or buyer’s country, or that are subject to sanctions or export controls; and anything else described as prohibited in our Terms of Use."
    ]
   ],
   [
    "Condition labelling",
    "Label parts honestly.",
    [
     "Every listing must state honestly whether the part is New or Tokunbo (Used), and must give the correct brand and part number. A part must not use a vehicle maker’s brand name or logo in a way that suggests it is genuine when it is not.",
     "Listing information such as fitment and compatibility must be accurate and based on reliable data."
    ]
   ],
   [
    "Reporting a listing or seller",
    "Use the report button or contact us.",
    [
     "If you think a listing is prohibited or counterfeit, use the report option on the listing or contact support@torkara.com. Brand owners and other rights holders can send a notice to Cenqal Limited, the owner of Tòrkárà, at legal@cenqal.com or compliance@cenqal.com. The notice should identify the work or brand, the listing, the sender’s contact details and a statement that they are the rights holder or authorised to act for them."
    ]
   ],
   [
    "What we do next",
    "We review reports and act.",
    [
     "We review reports promptly. Depending on what we find we may remove or restrict listings, pause payments, refund buyers, suspend or close accounts, and report conduct to the authorities or rights holders. Sellers whose listings are removed may be asked to provide evidence of authenticity.",
     "Repeated or serious breaches, including selling counterfeits, lead to permanent removal of the seller and loss of the blue or gold tick."
    ]
   ],
   [
    "Buyer remedies",
    "Refunds for prohibited or counterfeit items.",
    [
     "If you buy an item that turns out to be counterfeit or prohibited, you can request a return or refund under the Buyer Protection and Returns policy. We encourage you to report it so we can protect other buyers."
    ]
   ]
  ]
 ]
} as unknown as Record<string, LegalDoc>;
