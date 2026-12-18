# Waypoint Travel

A responsive travel website built with plain HTML, CSS and JavaScript, hosted on GitHub Pages.

**Live site:** https://walkersmcg-hue.github.io/travel-website/

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Home page with hero search, featured destinations, features, testimonials and a newsletter sign-up |
| `destinations.html` | All 12 destinations, filterable by region and trip style, searchable and sortable, with a details pop-up for each |
| `plan.html` | Trip budget calculator and a packing checklist that saves in the browser (localStorage) |
| `contact.html` | Contact form with client-side validation and an FAQ |

## Structure

```
css/style.css        all styles (responsive, mobile menu below 720px)
js/data.js           destination data used across pages
js/main.js           shared nav, scroll animations, cards and detail pop-up
js/home.js           home page logic
js/destinations.js   filtering, search and sorting
js/planner.js        budget calculator and packing list
js/contact.js        contact form validation
```

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

Photos are loaded from Unsplash; each card has a colour gradient fallback if an image can't load.
