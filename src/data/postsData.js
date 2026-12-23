// Blog post data with full content for individual post view
export const blogPosts = [
        {
                id: 1,
                slug: "hextech-file-hosting",
                title: "Hextech File Hosting",
                excerpt: "I got tired of relying on third-party file hosts. So I built my own.",
                content: `
## Why I Made This

I kept running into the same problem: every time I needed to share a file for a project, I'd either hit upload limits, deal with expiring links, or worry about where my files were actually being stored.

Since I already had a server running, I decided to build something myself. That's how **Hextech** came to be.

## What It Does

Hextech is a self-hosted file hosting platform. You upload files through a dashboard, and each one gets a permanent, shareable URL. Simple as that.

![system-architecture](theme:https://cdn.v1ggs.tech/sys_arch_dark1.png|https://cdn.v1ggs.tech/sys_arch_light.png)

The best part is complete ownership — your files live on your server, with no third parties involved. I use it for project assets, documentation, and anything I need to share quickly.

## What I Learned

This started as a learning project more than anything else. I wanted to explore:

- Building a backend in **Go** (turns out it's really fast)
- Working with **Cloudflare Tunnels** for secure networking
- Containerizing applications with **Docker**
- Creating a clean React frontend

The project taught me a lot about production infrastructure — proper file validation, security headers, CSRF protection, and other concepts that become important once you're building something real.

## The Dashboard

Here's what the file manager looks like:

![File Manager](https://cdn.v1ggs.tech/hextech/hextech_files_dark_ui.png)

Key features:
- Drag and drop uploads
- Instant shareable URLs
- Folder organization
- Activity log for tracking operations

## Tech Stack

| Component | Technology |
|-----------|------------|
| Backend | Go |
| Frontend | React |
| Database | SQLite |
| Deployment | Docker |
| Auth | Cloudflare Access |

Everything runs in a single container, making deployment straightforward on any VPS.

## Try It Out

If you'd like to set this up on your own server:

\`\`\`bash
curl -fsSL https://cdn.v1ggs.tech/install.sh | bash
\`\`\`

For detailed setup instructions, visit the documentation: **[hextech-app.v1ggs.tech](https://hextech-app.v1ggs.tech)**

The source code is available on **[GitHub](https://github.com/v1ggs-dev/hextech-file-hosting)** — contributions and feedback are always welcome.

---

*This project turned out to be a great learning experience. If you're interested in self-hosting or curious about the implementation, feel free to explore the repository.*
        `,
                category: "Tech",
                date: "Dec 25, 2024",
                readTime: "3 min read",
                featured: true,
                imageDark: "https://cdn.v1ggs.tech/hextech/hextech_banner_dark_theme.png",
                imageLight: "https://cdn.v1ggs.tech/hextech/hextech_banner_light_theme.png"
        }
];

export const categories = ["All", "Tech", "Gaming", "Design", "Personal"];

// Helper to get post by slug
export const getPostBySlug = (slug) => blogPosts.find(post => post.slug === slug);

// Helper to get featured posts
export const getFeaturedPosts = () => blogPosts.filter(post => post.featured);

// Helper to get related posts (same category, excluding current)
export const getRelatedPosts = (currentId, category, limit = 3) => {
        return blogPosts
                .filter(post => post.id !== currentId && post.category === category)
                .slice(0, limit);
};
