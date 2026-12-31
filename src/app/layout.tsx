import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SITE_CONFIG } from '@/data/site';
import { Navbar } from '@/components/navigation/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SmoothScroll } from '@/components/animations/SmoothScroll';
import { PageTransition } from '@/components/animations/PageTransition';

const generalSans = localFont({
  src: [
    { path: './fonts/general-sans-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/general-sans-500.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-general-sans',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: [
    { path: './fonts/jetbrains-mono-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/jetbrains-mono-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.name} — Full-Stack Developer & Software Engineering Student`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.tagline,
  keywords: [
    'Ebisa Getachew',
    'Full-Stack Developer',
    'Software Engineering Student',
    'Next.js',
    'React',
    'TypeScript',
    'NestJS',
    'PostgreSQL',
    'pgvector',
    'RAG',
    'Ethiopia',
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.name,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} — Full-Stack Developer`,
    description: SITE_CONFIG.tagline,
    images: [
      {
        url: '/images/og-image.webp',
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.name} — Full-Stack Developer`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_CONFIG.name} — Full-Stack Developer`,
    description: SITE_CONFIG.tagline,
    images: ['/images/og-image.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_CONFIG.siteUrl}/#person`,
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.siteUrl,
      email: SITE_CONFIG.email,
      jobTitle: 'Full-Stack Developer',
      sameAs: [SITE_CONFIG.githubUrl, SITE_CONFIG.linkedinUrl],
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Adama Science and Technology University (ASTU)',
      },
      knowsAbout: [
        'TypeScript',
        'Next.js',
        'React',
        'NestJS',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Prisma',
        'pgvector',
        'Retrieval-Augmented Generation',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_CONFIG.siteUrl}/#website`,
      url: SITE_CONFIG.siteUrl,
      name: SITE_CONFIG.name,
      description: SITE_CONFIG.tagline,
      publisher: { '@id': `${SITE_CONFIG.siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${generalSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-white text-[#18181b] selection:bg-[#18181b] selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScroll />
        <Navbar />
        <main id="main-content">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
      </body>
    </html>
  );
}
