# Stephen Waja's portfolio

My personal site, built with React and Vite and hosted on GitHub Pages at
https://stev-ven.github.io/stephen_portfolio.

## Run it locally

Needs Node 20.19 or newer (or 22.12 or newer).

```bash
npm install
npm run dev
```

`npm run lint` checks the code and `npm run build` makes a production build in `dist`.

## Update the content

| To change | Edit |
| --- | --- |
| Projects | `src/components/WorkCardData.jsx` |
| Bio and photo | `src/components/AboutContent.jsx` |
| Skills | `src/components/SkillsCard.jsx` |
| Email, phone numbers and social links | `src/components/Footer.jsx` |
| Colours and type | `src/index.css` |

In the project list, the entry marked `featured: true` gets the large treatment on the
home and projects pages.

## Contact form

Messages are sent through [EmailJS](https://www.emailjs.com). The service, template and
public key are set in `src/components/Form.jsx`. The field names (`from_name`,
`from_email`, `from_subject`, `message`) must match the EmailJS template.

## Deploy

```bash
npm run deploy
```

This builds the site and pushes `dist` to the `gh-pages` branch.
