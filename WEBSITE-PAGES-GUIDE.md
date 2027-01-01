# BAZZIKA MEDIA — expanded multi-page website

New pages: podcast.html, about.html, business.html, contact.html, news.html, programmes.html, youth-talent.html. The homepage is index.html. The pages use pages.css and pages.js; each has its own colour palette, responsive layout, motion and image/video sections.

Images are linked editorial starter photos from Unsplash. Replace the image src URLs with your approved photos or generated AI image URLs. The embedded YouTube video uses the existing supplied Bazzika interview ID Az7FrX_meN8; replace it with your own video ID when ready. Other topic links use YouTube search pages rather than invented video IDs.

Use /admin.html to publish content types: news, programme, podcast, interview, talent, business and announcement. Add a cover image and publish each record. Podcast/interview entries can use a direct audio URL in the Media URL field.

The contact page posts to the existing documented endpoint POST /api/public/contact. Run the original Node project with npm install and npm start.

## Additional interactive features (December 2026)

- **News subscriptions:** the News page posts email consent to `POST /api/public/subscribe`.
- **Bookings:** the Contact page includes a month calendar, date picker, time selector and IANA time-zone choice. Requests post to `POST /api/public/bookings`. A request is not a confirmed booking until the team confirms availability.
- **Home display:** live local time, time-zone selection, mini calendar, light/dark preference, brightness slider and browser text-to-speech welcome button. Voice playback uses the visitor's browser speech engine; it is not a recorded station voice.
- **Podcast:** extra video links, photo gallery, sample testimonials and sample candidate portraits. Live vote totals use `GET /api/public/votes`; ballot submissions use `POST /api/public/votes` with `{ "candidate": "Candidate One" }`. The client refreshes shared totals every 10 seconds when the API is available.

### Backend work required for production

The original supplied project did not include its server source. The endpoints above are front-end integration points and must be implemented on the server before public use. In particular:

- Store subscriptions securely, validate consent, and provide an unsubscribe mechanism.
- Validate booking dates/time zones server-side, prevent conflicting appointments, and send confirmation only after staff approval.
- Store election ballots centrally, enforce eligibility and one-vote rules server-side, protect against abuse, and publish aggregate results. Do not rely on browser local storage for an official election.
- Return vote counts as JSON, for example `{ "total": 23, "candidates": { "Candidate One": 10, "Candidate Two": 8, "Candidate Three": 5 } }`.

Candidate names, photos, profiles and testimonials in this build are clearly sample content. Replace them with approved real information before publishing.
