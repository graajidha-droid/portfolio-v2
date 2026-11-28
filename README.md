# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Resume PDF

This project now uses the exact resume file stored at `public/resume.pdf`.
 
 The résumé download uses the PDF under the Vite base path.

## Contact form

Edit `personalInfo.email` and `personalInfo.phone` in `src/data/resumeData.js`
to change the website's public contact details. To route form messages to a new
address, also update the EmailJS template's **To Email** field. The résumé PDF
has its own contact details and can be replaced at `public/resume.pdf`.

Set the three public EmailJS values listed in `.env.example`. The template uses
`name`, `email`, `title`, and `message`. Use the visitor's email for Reply-To.

If EmailJS reports `Gmail_API: Invalid grant`, open the EmailJS dashboard, go to
Email Services, and reconnect the Gmail account used by the configured service.
Confirm delivery with the dashboard's test email and a portfolio form submission.
If the service ID changes, update `VITE_EMAILJS_SERVICE_ID` and rebuild the site.
Visitors can use **Open in email app** to open a prefilled draft at any time.
An authorization failure retains the draft and switches the form to that action
for the rest of the page visit.
