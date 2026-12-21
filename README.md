# Data & AI portfolio

Use Node 22.12+ and npm. From the project directory run

```sh
npm install
npm run dev
```

Open the local URL Vite prints. Run `npm run lint` and `npm run build` before publishing. The build checks TypeScript and generates the static site in `dist/`. Use `npm run preview` to serve it locally.

## Personalize

Edit [src/data/content.ts](src/data/content.ts). The four projects link to their GitHub repositories. Set their `live` fields to add demo links. Keep the four navigation labels in sync with their lowercase section IDs if renaming them.

- Set `profile.email` for the public mail link and `profile.formSubmitId` for the form recipient. Use the public form identifier from the FormSubmit confirmation email. Changing the public mail link alone does not redirect submissions. The form sends name, email, optional phone, and message to FormSubmit. The visitor’s email is the reply address. Confirm the activation email from FormSubmit after the first submission, and repeat if you change the recipient. Check spam if needed. See [FormSubmit help](https://formsubmit.co/help).
- Set `profile.resumeUrl` to `/resume.pdf` and place your PDF in `public/resume.pdf`. Leaving this empty generates a plain-text résumé from the profile, skills, social links, and experience.
- To add a project, copy an existing project object, update its content and preview, and add it to the `projects` array.

Hover over a project card or tap its preview to flip it, or focus it and press Enter or Space. The row pauses while the back is visible. Select Details for the full project view.

Night Shift is a rooftop runner above About. Tap or press Space to jump, jump again in midair, and use Escape to pause. The best distance is stored in the browser.

Reduced motion disables continuous scrolling and the typewriter animation.

## Deploy

Import the repository into Vercel or Netlify, choose Vite, use `npm run build` as the build command and `dist` as the output directory. Alternatively, upload the built `dist` folder to Netlify. No backend or environment variables are required.

<details>
<summary>Portrait artwork and prompt</summary>

Edited from the supplied headshot with the built-in image generator and saved as `public/adarsh-portrait.webp`.

Edit the supplied square professional headshot itself, keeping this exact person's likeness. Preserve the original frontal pose, facial proportions, natural brown eyes, skin tone, hairline and hairstyle, trimmed black beard, expression, direct gaze, formal navy suit and pale blue open collar. Keep the same square portrait composition with a little room above his hair. Make him a sophisticated photorealistic cybernetic version of himself. On the VIEWER'S RIGHT side only, transform the outer temple, ear, outer cheekbone and jaw edge into refined inset dark graphite and brushed titanium robotic paneling, precisely machined seams, tiny silver mechanical details, and restrained deep red illuminated circuitry. The right eye has a delicate mechanical iris ring with a tiny ember-red light, keeping its natural size, position and pupil. Leave the central face, nose, lips, hair and the entire viewer-left face photographic, unmistakably the same man as in the supplied photo. Integrate a subtle red rim light on the augmented side. Clean and elegant, realistic editorial studio portrait for a professional black and red portfolio. True transparent background in place of white, clean hair edges. No helmet, mask, costume, weapons, scars, injuries, exposed flesh, text, logos, circles, graphic overlays or cartoon features.

</details>
