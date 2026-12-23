// Extensible registry of shipped projects.
// Only verified real projects live here — add new entries matching this shape as you ship them.
export const projects = [
  {
    id: 'hextech-file-hosting',
    slug: 'hextech-file-hosting',
    title: 'Hextech File Hosting',
    tagline: 'Self-hosted file sharing platform with permanent URLs, built to replace expiring third-party hosts.',
    summary:
      'Built from scratch to keep project assets, docs, and shares on my own server with zero third-party limits. Packaged in a single Docker container and protected behind Cloudflare Access and Tunnels.',
    status: 'Shipped',
    year: '2024',
    featured: true,
    stack: ['Go', 'React', 'SQLite', 'Docker', 'Cloudflare Access'],
    highlights: [
      'Drag-and-drop uploads with instant permanent shareable URLs',
      'Folder organization and operation activity log',
      'Single-container VPS deployment with CSRF & security headers',
      'Protected networking via Cloudflare Tunnels and Access',
    ],
    links: {
      github: 'https://github.com/v1ggs-dev/hextech-file-hosting',
      docs: 'https://hextech-app.v1ggs.tech',
      postSlug: 'hextech-file-hosting',
    },
    previews: [
      {
        id: 'overview',
        label: 'Overview',
        imageDark: 'https://cdn.v1ggs.tech/hextech/hextech_banner_dark_theme.png',
        imageLight: 'https://cdn.v1ggs.tech/hextech/hextech_banner_light_theme.png',
        alt: 'Hextech File Hosting overview interface',
      },
      {
        id: 'files',
        label: 'File Manager',
        imageDark: 'https://cdn.v1ggs.tech/hextech/hextech_files_dark_ui.png',
        imageLight: 'https://cdn.v1ggs.tech/hextech/hextech_files_dark_ui.png',
        alt: 'Hextech File Hosting file manager dashboard',
      },
      {
        id: 'architecture',
        label: 'Architecture',
        imageDark: 'https://cdn.v1ggs.tech/sys_arch_dark1.png',
        imageLight: 'https://cdn.v1ggs.tech/sys_arch_light.png',
        alt: 'Hextech File Hosting system architecture diagram',
      },
    ],
  },
];

/*
Template for adding another project:
{
  id: 'my-next-project',
  slug: 'my-next-project',
  title: 'Project Name',
  tagline: 'One crisp sentence on what it solves.',
  summary: 'Short factual description of what you built and why.',
  status: 'Shipped',
  year: '2026',
  featured: false,
  stack: ['TypeScript', 'React'],
  highlights: ['Key capability one', 'Key capability two'],
  links: {
    github: 'https://github.com/v1ggs-dev/repo-name',
    docs: null,
    postSlug: null,
  },
  previews: [],
}
*/
