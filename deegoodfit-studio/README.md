# DeeGoodFit Studio — Website Concept

An editorial, responsive website concept for DeeGoodFit Studio in Gwarimpa, Abuja.

**Status:** Presentation/demo only. This is not the official DeeGoodFit website and is not yet connected to the studio's enquiry systems.

## Local preview

This is a static HTML/CSS/JavaScript site. Open index.html in a browser or serve this directory with any static HTTP server. No package installation or build step is required.

## Concept direction

- Deep aubergine and warm ivory are the primary surfaces, with lime, coral and lavender accents.
- Large editorial typography creates a boutique strength-and-wellness feel.
- The content leads with women-only strength, coaching, nutrition support, consistency and community.
- Enquiry actions are distributed through the experience rather than saved for the footer.
- The membership helper lets a visitor choose the type of support they want to discuss without inventing package names, prices or durations.

## Included interactions

- Responsive desktop navigation and mobile menu.
- Sticky navigation, scroll-progress indicator and back-to-top control.
- Scroll reveal effects and a subtle desktop pointer accent.
- Keyboard-operable training experience selector.
- Interactive "find your starting point" enquiry helper.
- Horizontally scrollable photo gallery with keyboard-accessible lightbox controls.
- Client-side enquiry validation and message preparation.
- Reduced-motion preferences and mobile touch-friendly layouts.

## Brand and content accuracy

The concept uses only the business facts supplied in the project brief and public-facing brand positioning that was found during research. It does not publish membership prices, programme timetables, class availability, opening hours, a phone number, fake testimonials or a fabricated founder biography.

The founder section identifies Barrister Khadijah Mustapha Oseni as the founder and deliberately reserves space for an approved portrait and first-person biography.

The location shown is the brief's supplied address: 2nd Avenue, Gwarimpa, Abuja, Nigeria. The Google Maps panel is a search preview only; the exact map pin should be confirmed by the studio.

## Temporary photography

All photos in this demo are generic editorial stock placeholders. They do not depict DeeGoodFit's premises, staff, meals, founder or actual members. The gallery and image captions call this out. Replace them with brand-approved DeeGoodFit photographs before launch.

Some image URLs are sourced from Unsplash and are used in line with the Unsplash License. The studio should still approve the final visual assets and replacements before launch.

## Enquiry configuration

Open script.js and update the DEEGOODFIT_CONFIG object only after the business confirms its official WhatsApp contact number:

    const DEEGOODFIT_CONFIG = {
      whatsappNumber: "234XXXXXXXXXX",
      instagramUrl: "https://www.instagram.com/deegoodfit/"
    };

The phone number must be digits only, including the country code. The sample form currently validates the visitor's input and prepares an enquiry message, but does not transmit or store personal information. When a verified WhatsApp number is added, the form can open a pre-filled WhatsApp message for the visitor to review and send.

For a production website, connect the form to a business-owned endpoint or CRM, publish a privacy notice and confirm who will receive enquiries.

## Pre-launch items to confirm with DeeGoodFit

1. Official logo, brand fonts, exact colours and approved usage rules.
2. Approved studio, session, meal-prep and community photography.
3. Official WhatsApp/phone number and business email, if one should be published.
4. Current membership options, prices, durations and inclusions.
5. Current training formats, class timetable and booking process.
6. Exact Google Maps pin and confirmation of the public address.
7. Approved founder portrait and first-person biography.
8. Any member feedback or testimonials the studio specifically approves for public use.
9. The final privacy notice and form recipient / CRM details.

## Project location

This site lives in the deegoodfit-studio/ folder on the deegoodfit-demo branch of the existing hawkeye-website repository. It is isolated from the existing jofit-gym-center/ folder and does not change the repository's main branch.
