# NOTES - JHR Portfolio

## Assumptions Made

### Profile Photo
- No photo file was provided with the CV.
- `Hero.tsx` renders a styled `JHR` initials block as a fallback.
- **To use a real photo:** add `public/photo.jpg`, then replace the initials block in `Hero.tsx` with:
  ```tsx
  import Image from 'next/image'
  <Image src="/photo.jpg" alt="Jamil Hasan Rahul" width={208} height={208} className="object-cover" priority />
  ```

### GitHub Links
- The CV lists only the profile URL (`github.com/JamillimaJ`). Individual repo links per project are **not** in the CV.
- All project `github` fields in `lib/data.ts` currently point to the profile root.
- **Update needed:** replace each `github` value in `PROJECTS` with the actual repo URL once known.
- Production Betopia projects (ValorPro, HR Automation, Monica, Invoice OCR) are likely private repos - consider removing the GitHub link or pointing to a company org.

### Stat Bar Values
- **4 Production Systems** - counts: ValorPro, HR Automation, Monica, Invoice OCR (all at Betopia).
- **3 Research Projects** - counts: Healthcare IoT, Mental Health Monitoring, AQI Forecasting.
- **3.88 GPA** - taken verbatim from the CV (`3.88 / 4.00`).

### Date Handling
- `Betopia Limited: Sept 2025 – Present` is copied verbatim from the CV as provided.
- All other dates are taken verbatim.

### Education
- The CV states "Ongoing" with no expected graduation year. The education section is not explicitly rendered as a separate section (the CV has it after experience) - it is referenced in the Research section note about Green University. Add an `Education` component if needed using:
  - **Institution:** Green University of Bangladesh
  - **Degree:** B.Sc. in Computer Science and Engineering
  - **Graduated:** 2025
  - **CGPA:** 3.88 / 4.00

### Contact - Phone Number
- The CV includes `+88 01568 012284` but it is deliberately omitted from the Contact section for privacy/security reasons. Add it manually to `Contact.tsx` if desired.

### Languages Section
- Bengali (Native) and English (Fluent) from the CV are not rendered as a standalone section - they are metadata-level info. Add a language row to the Footer or Contact section if needed.

## Missing CV Data

| Field | Status |
|---|---|
| Individual project repo URLs | Not in CV - profile URL used as fallback |
| Education graduation year | Not specified - "Ongoing" |
| Personal photo | Not provided |
| Awards / certifications | Not mentioned in CV |
| Publications / paper links | Not mentioned - research is in-progress |
| Project demo / live URLs | Not in CV |
| Phone number in contact | Omitted intentionally |

## Design Decisions

- **Sections split in Work:** Production projects appear above a divider, Open Source below. This surfaces the most impressive work first.
- **Research closed by default:** per spec. Toggle state is local - resets on page reload.
- **No external icon library:** all icons are inline SVG to avoid bundle overhead and keep zero dependencies beyond `next`, `framer-motion`, and Tailwind.
- **Grain overlay:** pure CSS SVG filter data URI, no image asset required.
- **`output: 'export'` not set:** for GitHub Pages deployment, add `output: 'export'` and `basePath: '/Portfolio'` to `next.config.ts` and run `next build`.
