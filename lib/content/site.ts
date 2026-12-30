export const COOKIE_TYPES: ReadonlyArray<readonly [key: 'e' | 'p' | 'a' | 'm', title: string, text: string]> = [
 [
  "e",
  "Essential",
  "Keep you signed in, remember your cart and protect wallet actions."
 ],
 [
  "p",
  "Preferences",
  "Remember your country, currency and language."
 ],
 [
  "a",
  "Analytics",
  "Help us understand how Tòrkárà is used so we can improve it."
 ],
 [
  "m",
  "Marketing",
  "Show relevant offers and measure advertising."
 ]
] as never;
export const FOOTER_COLUMNS: Record<string, ReadonlyArray<readonly [label: string, href: string]>> = {
 "Shop": [
  [
   "Brakes",
   "/cat/Brakes"
  ],
  [
   "Engine",
   "/cat/Engine"
  ],
  [
   "All parts",
   "/search"
  ],
  [
   "Flash sales",
   "/flash"
  ],
  [
   "Compare sellers",
   "/compare"
  ]
 ],
 "Sell": [
  [
   "Seller Center",
   "/seller"
  ],
  [
   "Fees",
   "/fees"
  ],
  [
   "Verification by country",
   "/seller/requirements"
  ],
  [
   "Sign up",
   "/seller/register"
  ],
  [
   "Spotlight",
   "/advertise"
  ]
 ],
 "Dashboards": [
  ["Individual dashboard", "/dashboard/buyer"],
  ["Merchant dashboard", "/dashboard/merchant"],
  ["Distributor dashboard", "/dashboard/distributor"],
  ["Master admin dashboard", "/dashboard/admin"],
  ["Terms review step", "/terms-review"]
 ],
 "Support": [
  [
   "Help Center",
   "/help"
  ],
  [
   "Track an order",
   "/track"
  ],
  [
   "Disputes",
   "/resolution"
  ],
  [
   "Contact us",
   "/contact"
  ],
  [
   "Buyer protection",
   "/legal/buyer-protection"
  ],
  [
   "About",
   "/about"
  ]
 ]
};
export const SOCIALS = [['Facebook','facebook','https://facebook.com/jointorkara'],['Instagram','instagram','https://instagram.com/jointorkara'],['X','x','https://x.com/torkara'],['LinkedIn','linkedin','https://www.linkedin.com/company/torkara/'],['YouTube','youtube','https://youtube.com/@jointorkara']] as const;
export const FOOTER_LEGAL = [['Terms','terms'],['Privacy','privacy'],['Cookies','cookies'],['Wallet terms','wallet-terms']] as const;
