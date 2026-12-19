# Customization Guide

## 1. Edit business information
Open `js/config.js` and update:
- `businessName` and `tagline`
- `location` and `address`
- `phoneDisplay`, `phoneNumber` and `whatsappNumber`
- `email`
- `social.facebook` and `social.instagram`

Use a complete verified phone number. For `phoneNumber`, use the international number format with digits and a leading `+` (for example `+97798XXXXXXXX`). For `whatsappNumber`, use country code and digits only (for example `97798XXXXXXXX`). Replace these examples with the real business contacts; do not publish sample values.

The provided phone was masked and the supplied email was malformed / incomplete, so the contact buttons remain safely disabled until correct details are entered.

## 2. Replace imagery
Replace the sample Unsplash URLs in `index.html`, `about.html`, `services.html`, `gallery.html` and the `.hero` background in `css/style.css`. Use owner-provided photos or images whose usage terms you have checked. Add useful alt text for every image.

## 3. Confirm services and content
The demo interprets the listed services as food/snacks, rooms and local travel assistance. Confirm with the owner whether “Hices” means vehicle / ride / transport service and update the wording accordingly. Add actual menu items, room facilities, prices, opening hours, policies and verified business story only after confirmation.

## 4. Contact form behavior
The form checks required fields and email format. When `email` is configured, it opens the visitor's default email app with a prefilled draft. The visitor must review and send it. It does not submit to a database or send automatically. For a true online form, connect a trusted form backend or serverless endpoint and update the form handler.

## 5. Brand styling
Edit the CSS variables at the top of `css/style.css`:
- `--yellow` — primary yellow
- `--yellow-light` — pale yellow background
- `--ink` — primary text / dark background
- `--cream` — soft section background

## 6. Final pre-launch checklist
- Confirm official spelling of the restaurant name and tagline.
- Verify full phone, WhatsApp and email details.
- Add official social URLs.
- Replace all sample photos with approved business photos.
- Confirm exact location and map pin.
- Confirm menu, room details, local travel service scope, prices and opening hours.
- Test on an Android phone and desktop browser.
- Add a privacy notice if collecting visitor information through a backend form.
