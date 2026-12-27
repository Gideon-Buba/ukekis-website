/**
 * Content shared across the site. Screenshot paths match
 * public/app-screens/README.md. Keep the two in sync.
 */

export const SUPPORT_EMAIL = "support@ukekis.com";
export const SUPPORT_PHONE = "+2348187909619";
export const SUPPORT_PHONE_DISPLAY = "+234 818 790 9619";

/** A null link shows "Coming soon". Set the Google Play URL when it is live. */
export const STORE_LINKS: { appStore: string | null; googlePlay: string | null } = {
  appStore: "https://apps.apple.com/app/id6759455757",
  googlePlay: null,
};

export type Screen = {
  /** Path under /public, e.g. "/app-screens/customer/01-home.png". */
  src: string;
  /** Shown inside the empty frame until the screenshot is added. */
  label: string;
};

const c = (file: string, label: string): Screen => ({
  src: `/app-screens/customer/${file}`,
  label,
});
const v = (file: string, label: string): Screen => ({
  src: `/app-screens/vendor/${file}`,
  label,
});

export const SCREENS = {
  home: c("01-home.png", "Home"),
  search: c("02-search.png", "Search"),
  service: c("03-service.png", "Service details"),
  book: c("04-book.png", "Pick a time"),
  product: c("05-product.png", "Product details"),
  cart: c("06-cart.png", "Cart"),
  checkout: c("07-checkout.png", "Checkout"),
  order: c("08-order.png", "Order tracking"),
  bookings: c("09-bookings.png", "My bookings"),
  favourites: c("10-favourites.png", "Favourites"),
  report: c("11-report.png", "Report a listing"),
  profile: c("12-profile.png", "Profile"),
  vDashboard: v("01-dashboard.png", "Business dashboard"),
  vListings: v("02-listings.png", "My listings"),
  vAddListing: v("03-add-listing.png", "Add a listing"),
  vOrders: v("04-orders.png", "Orders"),
  vBookings: v("05-bookings.png", "Bookings"),
  vHours: v("06-business-hours.png", "Business hours"),
} satisfies Record<string, Screen>;

export type Step = {
  title: string;
  body: string;
  screen: Screen;
};

export const CUSTOMER_STEPS: Step[] = [
  {
    title: "Discover",
    body: "Browse local businesses by category — beauty, repairs, events, food, fashion and more — or search for exactly what you need.",
    screen: SCREENS.home,
  },
  {
    title: "Compare",
    body: "See photos, prices, delivery or service times, and reviews from customers who actually bought or booked.",
    screen: SCREENS.service,
  },
  {
    title: "Book or buy",
    body: "Pick a time slot for a service, or add products to your cart and check out in a few taps.",
    screen: SCREENS.book,
  },
  {
    title: "Pay safely",
    body: "Pay by card or bank transfer through Paystack. Your money is held safely and only released to the business once your order is delivered.",
    screen: SCREENS.checkout,
  },
  {
    title: "Track it",
    body: "Follow every order from confirmed to delivered, and see all your bookings in one place.",
    screen: SCREENS.order,
  },
];

export const VENDOR_STEPS: Step[] = [
  {
    title: "Set up for free",
    body: "Create your business profile and tell customers what you do.",
    screen: SCREENS.vDashboard,
  },
  {
    title: "List what you offer",
    body: "Add products and services with photos, prices and delivery or service times.",
    screen: SCREENS.vAddListing,
  },
  {
    title: "Set your hours",
    body: "Choose when you're open, so customers only book slots you can take.",
    screen: SCREENS.vHours,
  },
  {
    title: "Manage orders and bookings",
    body: "Accept bookings and move orders along from one dashboard. Customers see every update.",
    screen: SCREENS.vBookings,
  },
  {
    title: "Get paid to your bank",
    body: "Add your bank account when you sign up. Payments are released to you once orders are delivered.",
    screen: SCREENS.vOrders,
  },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Is Ukekis free to use?",
    a: "Yes. Downloading the app, browsing and creating an account are free for customers and businesses.",
  },
  {
    q: "How do payments work?",
    a: "You pay securely through Paystack by card or bank transfer. Ukekis holds the payment and only releases it to the business once your order is delivered, so you're covered if something goes wrong.",
  },
  {
    q: "Can I trust the reviews?",
    a: "Only customers who completed a booking or received an order can review it, so every review comes from a real purchase.",
  },
  {
    q: "What if someone behaves badly?",
    a: "Tap ⋮ on any listing or review to report it or block the person. Our team reviews reports within 24 hours and removes anyone who breaks the rules.",
  },
  {
    q: "How do I start selling on Ukekis?",
    a: "Download the app, sign up as a business, and add your first product or service. You can be live in minutes.",
  },
  {
    q: "When can I download it?",
    a: "Ukekis is on the App Store for iPhone now. The Android app is coming soon to Google Play.",
  },
];
