# App screenshots for the website

Drop screenshots here using **exactly these filenames**. The site loads them by
name, so a missing file just shows an empty phone frame until it's added.

Captured 2026-11-26 from the Android emulator (profile build, demo accounts:
Ngozi for customer screens, Glow by Adaeze and Segun Auto Clinic for vendor).

## How to take them

- **Portrait PNG, straight from the phone or emulator.** No cropping or frames;
  the site draws the phone frame itself.
- Android emulator (`ukekis_pixel`) is fine: 1080 × 2400. An iPhone is even better.
- Sign in with the **demo accounts** so the screens show full, tidy data:
  - Customer: `ngozi.client@demo.ukekis.com`
  - Vendor: `emeka.repairs@demo.ukekis.com`
- **No real customer data**: no real names, phone numbers, addresses or emails.
- Hide the clutter: full battery, no notifications in the status bar.
- Emulator screenshot: the camera button in the emulator side panel, or run
  `adb exec-out screencap -p > name.png`.

## customer/ — the customer journey (main interactive demo)

| File | Screen | Show |
|---|---|---|
| `01-home.png` | Home | Categories plus a full row of services and products |
| `02-search.png` | Explore / search | A search with several results |
| `03-service.png` | Service detail | Photo, price, vendor, the Book Now button |
| `04-book.png` | Book a service | Date and time slots picked |
| `05-product.png` | Product detail | Photos, price, Add to cart |
| `06-cart.png` | Cart | 1–2 items and the total |
| `07-checkout.png` | Confirm / pay | The confirmation screen before Paystack |
| `08-order.png` | Order tracking | An order with its status timeline |
| `09-bookings.png` | My bookings | Upcoming and past bookings |
| `10-favourites.png` | Favourites | A few saved items |
| `11-report.png` | Report sheet | Listing ⋮ → Report, with a reason selected |
| `12-profile.png` | Profile | Profile screen with My Orders etc. |

## vendor/ — the business side

| File | Screen | Show |
|---|---|---|
| `01-dashboard.png` | Vendor home | Earnings / stats and today's activity |
| `02-listings.png` | My listings | Several products and services |
| `03-add-listing.png` | Add / edit listing | The form with photos filled in |
| `04-orders.png` | Orders | Orders in different statuses |
| `05-bookings.png` | Bookings | Pending and confirmed bookings |
| `06-business-hours.png` | Business hours | Opening hours set |

## video/ — optional

Short screen recordings for the hero section. Under 20 seconds, no sound, MP4.

| File | Show |
|---|---|
| `customer-flow.mp4` | Home → open a service → book a slot |
| `vendor-flow.mp4` | Dashboard → accept a booking |

Emulator recording: `adb shell screenrecord /sdcard/clip.mp4`, stop with
Ctrl+C, then `adb pull /sdcard/clip.mp4`.
