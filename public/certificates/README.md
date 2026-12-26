# Certificates Asset Folder

Drop certificate **image files** (`.png`, `.jpg`, `.jpeg`, or `.webp`) into the appropriate subfolder below, then add or update an entry in `src/data/certificates.js`.

```text
public/
  certificates/
    ai/
      NIT_Trichy.jpeg                       (uploaded)
      generative-ai-microsoft-linkedin.png  (uploaded)
    programming/
    cloud/
    salesforce/
      agentblazer-champion.png              (ready to upload)
    cybersecurity/
    hackathons/
    other/
      MongoDB.png                           (ready to upload)
```

Example entry in `src/data/certificates.js`:

```js
{
  id: 'my-cert',
  title: 'Certificate Name',
  issuer: 'Organization',
  date: '2026',
  category: 'AI / ML',
  credentialId: '',
  file: '/certificates/ai/example.png',
  thumbnail: '/certificates/ai/example.png',
  verificationUrl: '',
  summary: 'Short verified note about the credential.',
}
```
