# Kinga Safi Cleaning and Fumigation

Kinga Safi Cleaning and Fumigation is a professional website for Kinga Safi Services Limited in Kenya. It helps customers learn about cleaning and fumigation services, explore suitable options, and prepare enquiries or quote requests by phone, email, or WhatsApp.

Built with React and TypeScript, the project combines a responsive customer-facing experience with an Express server, practical form protection, SEO support, and accessible navigation.

## Features and Benefits

- **Clear service information:** Dedicated pages for residential, office, commercial, deep, post-construction, carpet, and fumigation services.
- **Simple enquiries:** Quote and contact forms prepare WhatsApp messages, with no form details automatically sent to the website.
- **Useful customer resources:** Pricing guidance, frequently asked questions, service articles, privacy information, terms, and accessibility details.
- **Search and sharing support:** Dynamic sitemap and robots configuration, page metadata, structured data, and social sharing information.
- **Privacy-conscious forms:** CSRF protection, same-origin checks, input validation, rate limiting, and optional cookie preferences.
- **Responsive and accessible:** Mobile-friendly layouts, keyboard navigation, reduced-motion support, and clear page structure.
- **Local service focus:** Information is presented for customers in Kenya, with prices discussed in Kenyan Shillings (KSh).

## Getting Started

### Requirements

- Node.js 20 or newer
- npm

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ambroseoliver/king-safi-cleaning-and-fumigation-.git
   cd king-safi-cleaning-and-fumigation-
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Optionally copy the example environment file:
   ```bash
   cp .env.example .env
   ```

### Environment Configuration

- `APP_URL`: The public website address, used for sitemap, robots, and canonical URLs.
- `PORT`: The server port; the default is `3000`.
- `CSRF_SECRET`: A secret used to sign form tokens. If omitted, the server creates an ephemeral secret when it starts.

### Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`. The application includes both Vite's development interface and the Express server.

### Production Build

```bash
npm run build
npm start
```

Use `npm run lint` to run the TypeScript check and `npm run preview` to preview a Vite build.

## Contributing

Contributions are welcome. Please help keep the project clear, accessible, and consistent:

1. Review open [issues](https://github.com/ambroseoliver/king-safi-cleaning-and-fumigation-/issues) or open an issue describing a bug or proposed improvement.
2. Create a branch for your focused change.
3. Follow the existing React, TypeScript, Tailwind CSS, and component patterns.
4. Run `npm run lint` and `npm run build` before submitting.
5. Add concise testing notes and describe any user-facing behavior changes in your pull request.

For security-sensitive reports, include relevant reproduction details privately rather than publishing credentials or exploitable steps in a public issue.

## License

The source identifies as Apache License 2.0 in `src/App.tsx`. Please review the project license terms before redistribution or commercial reuse.

## Acknowledgments

The project is developed for Kinga Safi Cleaning and Fumigation, with thanks to the team and customers who contribute real service knowledge. It also uses React, Express, Vite, Tailwind CSS, TypeScript, and Lucide icons.

## Feedback

Questions, bug reports, and improvement suggestions are welcome through the [issue tracker](https://github.com/ambroseoliver/king-safi-cleaning-and-fumigation-/issues). For current Kinga Safi services or quotes, contact the team through the website, phone, email, or WhatsApp.
