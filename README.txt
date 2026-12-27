RA DEAGON V3 — Quotex Floating Bot (Static Site)
Developer: ARAFAT FX
Official Logo: CANDLE HACK

Files included:
- loader.js               : Bookmarklet-loaded floating bot & dashboard overlay
- candle-hack-logo.jpg    : Official CANDLE HACK logo
- dashboard-reference.mp4 : Embedded dashboard reference video
- README.txt              : Deployment & usage instructions

How to Deploy on GitHub + Render:
1. Extract RA_DEAGON_V3_STATIC.zip.
2. Upload all 4 files directly to the root of a GitHub repository.
3. On Render, create a new Static Site connected to that repository.
   - Build Command: (leave empty)
   - Publish Directory: .
4. After deployment, note your Render URL (e.g., https://your-app.onrender.com).

Verify these URLs load in your browser:
- https://YOUR-RENDER-DOMAIN/loader.js
- https://YOUR-RENDER-DOMAIN/candle-hack-logo.jpg
- https://YOUR-RENDER-DOMAIN/dashboard-reference.mp4

Final Bookmarklet (replace YOUR-RENDER-DOMAIN with your actual Render domain):
javascript:(d=>{d.getElementById('fireqx-root')?.remove();let s=d.createElement('script');s.src='https://YOUR-RENDER-DOMAIN/loader.js?'+Date.now();d.head.append(s)})(document)

How to Use:
- Open Quotex in Android Chrome and run the bookmarklet.
- Tap the floating RA DEAGON logo to open the dashboard and automatically start the 6-second analysis sequence.
- Use the minimize (−) button to close only the dashboard; the floating logo remains draggable.
- At exactly 6.0 seconds, the dashboard closes automatically and displays the glowing UP/DOWN signal arrow overlay.
