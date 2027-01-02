# Search suggestions and sponsored search

The header search box shows suggestions while the person types (from 2 characters, 250 ms pause, stale answers ignored, 17-character VINs skipped). Nothing is ranked, filtered or promoted in the browser.

| Endpoint | Purpose |
| --- | --- |
| `GET /search/suggest?q=` | Public. Returns `{query, parts[], merchants[], distributors[], people?[]}`. Parts: `{id, name, price, sellerName, sponsored?, adRef?}`. Stores: `{id, name, kind, verified?, location?, avatarUrl?}`. People: `{username, displayName, avatarUrl?}`, only when the session is signed in. `query` echoes the text answered. |
| `POST /search/ads/click` `{adRef}` | Sent when a sponsored suggestion is opened. |

Sponsored search (paid plan, the "Sponsored search" ad product):
- Server rule: sponsored parts come first in `parts`, then organic. One part per advertiser, at most the admin "search max" rule (3 by default); only live, paid, in-stock parts from sellers in good standing that match the words. Organic results must not repeat a sponsored part.
- `sponsored: true` is set only by the server; the UI always shows the "Sponsored" label for it. The same rule applies on `/search?q=` (sponsored parts above the organic results).
- The browser never decides billing. The server must count impressions and clicks itself, de-duplicate, rate-limit and filter bots; `adClick` is only a hint and is never trusted for charging. `adRef` is an opaque reference, not a secret, and is never placed in the address.
- Rate-limit `/search/suggest` per IP/session; never return hidden, suspended or unpublished sellers or products; people only for signed-in requests.

Until the endpoint exists nothing drops down (no placeholder notice); search still works with Enter or the button. When connected and nothing matches, the box says "No quick matches yet."

## Featured stores on the sellers directory
`/sellers` (merchants, distributors, individuals) shows a "Featured stores" block above the list for stores on a paid featured-storefront plan, labelled "Sponsored", up to 3, narrowed by the seller-type filter (a merchant-only view shows only featured merchants, and so on). Data: `GET /sellers/featured` → `Seller[]`, chosen and ordered by the server with the same rules as sponsored search (live, paid, seller in good standing, one placement per advertiser). The organic list must not repeat a featured store. Impressions and clicks are counted by the server.
