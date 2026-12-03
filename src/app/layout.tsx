import type { Metadata } from 'next';
import { Inter, Playfair_Display, Outfit } from 'next/font/google';
import { prisma } from '@/lib/prisma';
import '@/styles/fonts.css';
import '@/styles/globals.css';
import SmoothScroll from '@/app/components/SmoothScroll';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

// Outfit is the default heading font (pairing-modern-sans) — always preloaded
const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

// Playfair Display is only used in the non-default 'pairing-classic' mode — not preloaded
const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  preload: false,
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    const setting = await prisma.setting.findUnique({
      where: { key: 'app_settings' },
    });
    if (setting) {
      const appSettings = JSON.parse(setting.value);
      return {
        title: {
          default: appSettings.defaultMetaTitle || 'KVK Mehsana | Krishi Vigyan Kendra, Mehsana',
          template: `%s | ${appSettings.siteName || 'KVK Mehsana'}`,
        },
        description: appSettings.defaultMetaDescription || 'Official Website of Krishi Vigyan Kendra, Mehsana (ICAR). Empowering farmers through agricultural technology assessment, frontline demonstration, and capacity development.',
        icons: {
          icon: appSettings.faviconUrl || '/uploads/2021/09/KVK_logo2.png',
        },
        keywords: ['KVK', 'KVK Mehsana', 'Krishi Vigyan Kendra', 'ICAR', 'Agriculture', 'Mehsana', 'Farmers', 'Krishi Vigyan Kendra Mehsana'],
      };
    }
  } catch (error) {
    console.error('Failed to generate metadata:', error);
  }

  return {
    title: {
      default: 'KVK Mehsana | Krishi Vigyan Kendra, Mehsana',
      template: '%s | KVK Mehsana',
    },
    description:
      'Official Website of Krishi Vigyan Kendra, Mehsana (ICAR). Empowering farmers through agricultural technology assessment, frontline demonstration, and capacity development.',
    icons: {
      icon: '/uploads/2021/09/KVK_logo2.png',
    },
    keywords: ['KVK', 'KVK Mehsana', 'Krishi Vigyan Kendra', 'ICAR', 'Agriculture', 'Mehsana', 'Farmers'],
  };
}

export const revalidate = 10; // Cache and revalidate settings every 10 seconds for speed

async function getThemeAndFont() {
  return {
    theme: 'theme-kvk',
    fontPairing: 'pairing-modern-sans',
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let { theme, fontPairing } = await getThemeAndFont();
  if (theme.startsWith('{')) theme = 'theme-ivy-league';
  if (fontPairing.startsWith('{')) fontPairing = 'pairing-classic';

  const isModernFont = fontPairing === 'pairing-modern-sans';

  return (
    <html 
      lang="en" 
      className={`${inter.variable} ${playfairDisplay.variable} ${outfit.variable} ${theme}`}
      style={{
        '--font-heading': isModernFont ? "var(--font-outfit), sans-serif" : "var(--font-playfair), serif",
        '--font-body': "var(--font-inter), sans-serif",
      } as React.CSSProperties}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                window.addEventListener('unhandledrejection', function(e) {
                  if (e && e.reason && (String(e.reason).includes('M_ID') || String(e.reason).includes('bis_skin_checked'))) {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                });
              }
            `,
          }}
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
