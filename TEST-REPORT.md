# Website test report

**12 December 2026 · Chrome · Private local preview**

## Coverage

A temporary browser test page loaded the three independent demos and the collection page at 320, 360, 375, 390, 414, 430, 480, 768, 1024, 1280, 1440 and 1920 CSS pixels. Automated frame heights were 810 or 900 pixels. The final run completed 324 assertions. Additional scans reported no horizontal page overflow, flagged text overflow, undersized visible buttons or blocked hero control centres for the tested states. Internal course and photo rails intentionally scroll on narrow screens.

| Area | Result |
| --- | --- |
| Layout | Reviewed all three designs visually at phone, tablet and desktop widths. Checked headers, photo placement, calls to action and narrow-screen forms. |
| Navigation | Verified internal anchor targets, menu opening and Escape, section navigation and return-to-top links. Tested the separate live design and viewport switcher. |
| Programs | Tested all five Horizon choices and four admission steps, the five Academic directory destinations and the Officer course expansions. Tested program-specific field selection. |
| Forms | Checked missing required fields, malformed phone and email, consent, mobile number normalisation and the WhatsApp draft URL with sample values including an ampersand. The external launch was intercepted in the test page. No message or application was sent. |
| Contact | Checked the exact call and WhatsApp destinations. No phone call was placed. |
| Photographs | All page images decoded. Checked viewer opening, caption changes, reverse navigation and closing. Confirmed actual right-arrow and Escape operation in the Officer viewer. |
| Video | All three demos started the local 15-second MP4 with native controls at 848 × 478. The full file also decoded without errors in FFmpeg. |
| Interaction | Verified the academic hero controls with real pointer clicks, the training panel changes, gallery zoom, FAQ toggles and the ambient motion switch. |
| Code | JavaScript syntax checks passed. No page-origin script errors appeared in the inspected Chrome logs. Static checks cover asset paths, fragment targets and duplicate IDs. |

## Corrections during testing

- Increased small program controls to a minimum of 44 pixels and adjusted the narrowest header spacing.
- Limited the gallery animation to its expanding width so a phone-to-tablet resize cannot temporarily widen the page.
- Corrected the stacking order over the academic slideshow. The next and previous controls now receive pointer clicks.
- Adjusted the phone carousel height to keep its controls above the bottom contact strip at the tested viewport sizes.

## Limits

Testing used responsive frames in Chrome. Physical phones, Safari, Firefox, standalone file viewers and direct file-protocol playback were not independently tested. The package uses relative URLs, local assets and ordinary deferred scripts. Native fullscreen behaviour and handing off to a dialler or WhatsApp depend on the device. Reduced-motion CSS and script branches were inspected, and the manual pause control was exercised. OS-level reduced motion, touch gestures on hardware, screen-reader compatibility and sustained performance on entry-level devices remain unmeasured.

The client preview is interactive. No screenshots, temporary test pages, sample form entries or external analytics are included.
