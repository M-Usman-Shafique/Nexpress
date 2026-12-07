# Nexpress

Nexpress is a Next.js application configured to integrate with a WordPress backend through GraphQL. It uses WP Engine Atlas tooling for the WordPress connection and includes Firebase and NextAuth dependencies for additional application capabilities.

## Tech stack

- **Framework:** Next.js 14
- **UI:** React 18
- **Headless CMS:** WordPress
- **WordPress integration:** WP Engine Atlas for Next.js
- **API layer:** GraphQL
- **Authentication:** NextAuth.js
- **Additional services:** Firebase
- **UI components:** Radix UI
- **Animation:** Framer Motion
- **Styling:** Tailwind CSS
- **Utilities:** date-fns, next-themes, React Icons

## Integration overview

The project is configured to connect a Next.js frontend to a WordPress backend.

The inspected configuration includes:

- WordPress URL and hostname configuration
- A configurable WordPress GraphQL endpoint
- A Next.js rewrite for the `/graphql` route
- Remote image hostname configuration for WordPress media
- WP Engine Atlas integration

This provides the foundation for a headless WordPress architecture: WordPress can serve as the content backend while Next.js provides the frontend experience.

## Getting started

### Prerequisites

- Node.js
- npm
- A WordPress installation
- A WordPress GraphQL endpoint
- Firebase and OAuth credentials if the corresponding integrations are used

### Installation

```bash
git clone https://github.com/M-Usman-Shafique/Nexpress.git
cd Nexpress
npm install
```

### Environment configuration

Create a `.env.local` file in the project root. Use `.env.example` for the exact variable names.

| Variable group | Purpose |
|---|---|
| `NEXT_PUBLIC_GRAPHQL_ENDPOINT` | WordPress GraphQL API endpoint |
| `NEXT_PUBLIC_WORDPRESS_URL` | WordPress website URL |
| `NEXT_PUBLIC_WORDPRESS_HOSTNAME` | Hostname used for remote WordPress images |
| GitHub OAuth variables | GitHub authentication configuration |
| NextAuth variables | Authentication configuration |
| Firebase variables | Firebase client configuration |

Do not place private credentials in public environment variables. Keep server-side secrets out of source control.

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build and run for production

```bash
npm run build
npm run start
```

## GraphQL configuration

The Next.js configuration rewrites the `/graphql` path to the endpoint specified by:

```env
NEXT_PUBLIC_GRAPHQL_ENDPOINT=
```

Make sure the WordPress GraphQL endpoint is reachable and correctly configured.

## WordPress image configuration

The Next.js image configuration uses the hostname supplied through:

```env
NEXT_PUBLIC_WORDPRESS_HOSTNAME=
```

Set this to the hostname serving your WordPress media assets.

## Current frontend structure

The inspected homepage renders several UI sections and components, including:

- Hero
- Animated cards
- Icon cloud
- Testimonials

The repository also includes WordPress-related configuration, authentication dependencies, and Firebase dependencies.

## Development notes

- Verify the WordPress GraphQL endpoint is accessible before testing content integration.
- Configure the permitted remote image hostname for WordPress media.
- Ensure any required WordPress GraphQL plugin and schema are configured on the CMS side.
- Configure authentication and Firebase credentials only for the integrations used by your deployment.

## License

No repository license has been confirmed.
