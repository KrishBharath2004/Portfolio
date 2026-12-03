# Bharath V: Data Analyst Portfolio

Multi-page portfolio built with plain HTML, CSS and JavaScript. No build step, no dependencies.

**Pages:** Home, About, Skills, Projects, Education, Resume (view and download), Contact, 404.
**Features:** interactive sample chart, typing headline, animated counters, skill tabs, expandable project details, dark/light mode, scroll progress bar, back-to-top, mobile menu, contact form (opens email app), copy-email button, SEO tags, GA4 ready.

## Structure
```
index.html about.html skills.html projects.html education.html resume.html contact.html 404.html
assets/css/style.css          styles and colours
assets/js/main.js             your details, nav, footer, interactions
assets/Bharath_V_Resume.pdf   resume used by the download buttons
```

## Customise
- **Details:** edit `SITE` at the top of `assets/js/main.js`. Add LinkedIn and GitHub URLs there and they appear in the footer.
- **Resume:** replace `assets/Bharath_V_Resume.pdf` and keep the same file name.
- **Project screenshots:** put images in `assets/img/` and replace the coloured `.thumb` div in `projects.html` with `<img src="assets/img/name.png" alt="Dashboard screenshot" style="width:100%;height:auto">`. Add links to the live report or repo inside each project.
- **Contact form:** opens the visitor's email app addressed to you. For direct sending, switch to Formspree or FormSubmit.
- **Analytics:** GA4 is already enabled with Measurement ID `G-QJ1H21JWEH`.
- **Colours:** edit the variables at the top of `style.css`.

## Privacy note
Your resume PDF is public once uploaded. It includes your date of birth and home address. Consider uploading a version without them.

## Deploy on GitHub Pages
1. Create a repository (`yourusername.github.io` for a personal site).
2. Upload all files and folders, keeping the structure.
3. Settings, Pages, Deploy from a branch, **main**, **/ (root)**, Save.
4. Visit `https://yourusername.github.io/` after a minute or two.

## Preview locally
Run `python3 -m http.server` in this folder and open http://localhost:8000.
