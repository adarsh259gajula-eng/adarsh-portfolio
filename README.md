# Data & AI portfolio

Use Node 22.12+ and npm. From the project directory run

```sh
npm install
npm run dev
```

Open the local URL Vite prints. Run `npm run lint` and `npm run build` before publishing. The build checks TypeScript and generates the static site in `dist/`. Use `npm run preview` to serve it locally.

## Personalize

Edit [src/data/content.ts](src/data/content.ts). The four projects link to their GitHub repositories. Set their `live` fields to add demo links. The playground charts use sample data. Keep the four navigation labels in sync with their lowercase section IDs if renaming them.

- Set `profile.email` for the public mail link and `profile.formSubmitId` for the form recipient. Use the public form identifier from the FormSubmit confirmation email. Changing the public mail link alone does not redirect submissions. The form sends name, email, optional phone, and message to FormSubmit. The visitor’s email is the reply address. Confirm the activation email from FormSubmit after the first submission, and repeat if you change the recipient. Check spam if needed. See [FormSubmit help](https://formsubmit.co/help).
- Set `profile.resumeUrl` to `/resume.pdf` and place your PDF in `public/resume.pdf`. Leaving this empty generates a plain-text résumé from the profile, skills, social links, and experience.
- To add a project, copy an existing project object, update its content and preview, and add it to the `projects` array.
- Edit `models`, `losses`, and `stats` for the simulated playground. The refresh button varies the example model scores locally.

Hover over a project card or tap its preview to flip it, or focus it and press Enter or Space. The row pauses while the back is visible. Select Details for the full project view.

Type **robot** outside a form or click the logo five times to start a dance. Reduced motion disables the dancing and continuous scrolling.

## Deploy

Import the repository into Vercel or Netlify, choose Vite, use `npm run build` as the build command and `dist` as the output directory. Alternatively, upload the built `dist` folder to Netlify. No backend or environment variables are required.
