# etcetera. — Google Sheets edition

A public micro-journal. No database or login integration. Published Google Sheets CSV is the only content source.

## Preview
Open Terminal in this folder and run `python3 -m http.server 8000`, then visit http://localhost:8000.

## Publish
Create a public GitHub repository called `etcetera`, upload the contents of this folder (not the enclosing folder), and enable Pages from main / (root). No build tools required.

## Write
Edit your restricted original Google Sheet, Thoughts tab. Use ID, Date, Title, Body, Color headers. Give each new thought a larger numeric ID. The site sorts newest ID first. Colors: Orange, Yellow, Pink, Forest, Plum, Slate, Coral, Sage. Rows lacking a title or body are skipped. All published content is public; do not put private drafts there. Google may take a few minutes to republish changes.

The public CSV link is in app.js. No credentials are included. If Google blocks cross-origin requests or the feed is unavailable, the site displays a retry message.
