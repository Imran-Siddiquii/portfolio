export const features = [
  {
    id: 'checkout',
    title: 'Configurable hotel checkout',
    scope: 'Laravel API · React dashboard · Guest PWA',
    requirement:
      'Hotel staff needed to change checkout fields in the dashboard while preserving the options and defaults guests already saw. The migration covered surname, scheduling, guest type, room, delivery destination, and telephone.',
    delivery:
      'I built the stored configuration and access permissions, the dashboard editor, and the guest-side rules that apply the saved configuration. Staff can manage translated labels, edit options, hide fields, and lock inputs independently.',
    decision:
      'I compared legacy behavior with the imported configuration before switching the source of truth. The guest-type audit checked 495 effective hotel and cart-link configurations against the requirements workbook, covering visibility, labels, and options. Custom help text and runtime rules outside the migration stayed on their existing paths.',
  },
  {
    id: 'vouchers',
    title: 'Voucher redemption and refunds',
    scope: 'Laravel API · React dashboard · Guest PWA',
    requirement:
      'Hotels needed to choose a voucher provider, validate balances, redeem one or more vouchers, and refund an order. Existing hotels needed to keep their legacy voucher behavior.',
    delivery:
      'I built a provider interface for voucher validation, balance lookup, redemption, and refunds, with dashboard configuration and checkout support. I added fallback behavior for providers with a shared endpoint and covered multiple-voucher redemption.',
    decision:
      'I recorded which provider handled each successful debit so manual and automatic refunds follow the original transaction. Changing a hotel’s current provider settings therefore does not change where an existing refund is routed.',
  },
  {
    id: 'payments',
    title: 'PayOne payment lifecycle',
    scope: 'Laravel API · React dashboard · Guest PWA',
    requirement:
      'Guests needed to complete payment through PayOne and return to checkout. Staff needed access to payment status and receipt information when handling the order.',
    delivery:
      'I integrated PayOne payment inquiries and redirect handling in the API and guest app, and brought status and receipt details into the staff dashboard.',
    decision:
      'I paired the guest-facing redirect with a separate payment inquiry. That gives staff a way to check the payment after the guest leaves checkout or misses the return screen.',
  },
  {
    id: 'loyalty',
    title: 'Membership points and cart recommendations',
    scope: 'Laravel API · React dashboard · Guest PWA',
    requirement:
      'Guests needed to redeem membership points during ordering. Hotels also needed to manage what the cart recommends to guests.',
    delivery:
      'I implemented member identification and points redemption across the API and both interfaces. I also built product recommendation rules, a dashboard configuration screen, guest cart suggestions, and supporting analytics.',
    decision:
      'I put recommendation rules behind dashboard configuration so staff could manage offers without a PWA release. The guest cart consumes those rules as part of the existing ordering flow.',
  },
  {
    id: 'webp',
    title: 'Responsive images and legacy backfill',
    scope: 'Laravel API · React dashboard · Guest PWA · Cloud storage',
    requirement:
      'The guest app needed smaller images for different screen sizes, including images hotels had already uploaded. Existing image URLs had to keep working throughout the rollout.',
    delivery:
      'I implemented asynchronous WebP generation, responsive image delivery, and original-image fallback across three codebases. I also built a backfill workflow for historical images and cleanup for assets that were no longer referenced.',
    decision:
      'I made the backfill resumable and scoped it by hotel, with a reviewable manifest before applying changes. The original image and URL remain usable while variants are generated, so the backfill can run in stages.',
  },
  {
    id: 'inbox',
    title: 'Omnichannel inbox and guest directory',
    scope: 'Go service · TypeScript SDK · Laravel API · React dashboard',
    requirement:
      'Staff needed to find previous conversations, reply consistently, leave private notes, and manage guest records while working through incoming messages.',
    delivery:
      'I contributed across the messaging service, SDK, and dashboard, adding quick replies, conversation search, staff-only notes, profile editing, and a paginated People directory with filtering and bulk tagging.',
    decision:
      'I separated the actions for leaving and closing a conversation and preserved staff attribution on note edits. I also worked on unread-count synchronization and cases where live updates could overwrite a profile draft.',
  },
  {
    id: 'staff-mobile',
    title: 'Staff request workflows on mobile',
    scope: 'React Native · Laravel API · Pushy',
    requirement:
      'Staff needed to manage guest requests away from the dashboard, including updating several requests together and attaching notes or photos from a phone.',
    delivery:
      'I built bulk status updates, internal notes, request-image uploads, and payment details in the staff app. I also integrated Pushy notifications and worked on navigation from a notification to its request.',
    decision:
      'I linked the notification flow to the request staff needed to handle, so opening it takes them directly to the work from the alert.',
  },
];

export const bugs = [
  {
    title: 'Duplicate confirmations and checkout stuck after reload',
    detail:
      'Made order-confirmation replies idempotent and added reload recovery so the checkout can restore the existing order state.',
  },
  {
    title: 'Refund routed to a different provider after a settings change',
    detail:
      'Tied the refund to the provider used for the debit. Added regression cases for both manual and automatic refunds.',
  },
  {
    title: 'Voucher tax notice lost during the checkout migration',
    detail:
      'Compared the old and new checkout and confirmed the tax notice and the hotel’s total alert had separate visibility rules. Restored the tax notice independently and checked the combinations with focused tests.',
  },
  {
    title: 'Missing Korean surname label',
    detail:
      'Traced the blank label to an empty built-in translation that checkout used when there was no saved label. Filled the translation and verified the Korean and English lookup paths.',
  },
  {
    title: 'Language menu empty on first dashboard load',
    detail:
      'Reproduced the timing issue during hotel-account handoff. Verified in staging that the fixed dashboard displayed the selected language and all six options on first load without a refresh.',
  },
  {
    title: 'Open staff chat and draft reset during background refresh',
    detail:
      'Kept the chat mounted while request data refreshed so staff could continue composing a reply.',
  },
  {
    title: 'WebSocket error when leaving a live chat',
    detail:
      'Reproduced a race between unsubscribe and disconnect in Chrome. Verified the corrected cleanup sequence and checked that the client could still reconnect and subscribe.',
  },
  {
    title: 'Guest app stuck loading a new version after deployment',
    detail:
      'Fixed stale-asset and version-transition failures that could leave the PWA blank on first load or keep the cart loading indefinitely.',
  },
  {
    title: 'Malformed chatbot responses interrupted fulfilment',
    detail:
      'Added validation for malformed call-to-action data and unsupported responses, contained translation failures to the affected request, and wired crash-regression checks into the test command.',
  },
  {
    title: 'Guest image upload failed during conversion',
    detail:
      'Traced the failure to a PHP runtime built without WebP support. Confirmed the missing codec and identified the runtime update needed to restore encoding.',
    status: 'Diagnosed',
  },
];
