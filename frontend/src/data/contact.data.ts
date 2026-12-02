// Optional private data, loaded from a git-ignored local file (see contact.private.example.json).
// import.meta.glob returns an empty object when the file does not exist, so builds work without it.
const privateModules = import.meta.glob<{ phone?: string }>('./contact.private.json', { eager: true, import: 'default' });
const privateContact: { phone?: string } = Object.values(privateModules)[0] ?? {};

export const contactData = {
  name: 'Emmanuel Valenciano',
  fullName: 'Emmanuel Valenciano Villalobos',
  email: 'emmanuel.j.valenciano@gmail.com',
  // Private, optional: only shown when a local contact.private.json exists (never committed).
  phone: privateContact.phone,
  location: 'San José, Costa Rica',
  github: {
    url: 'https://github.com/EJW1001001',
    handle: 'EJW1001001',
  },
  linkedin: {
    url: 'https://www.linkedin.com/in/emmanuel-valenciano-96069529a/',
    handle: 'emmanuel-valenciano',
  },
  scholar: {
    // TODO: replace with the real Google Scholar profile URL
    url: 'https://scholar.google.com/',
  },
  orcid: {
    // TODO: replace with the real ORCID iD URL
    url: 'https://orcid.org/',
  },
  resumeUrl: '/resume.pdf',
};
