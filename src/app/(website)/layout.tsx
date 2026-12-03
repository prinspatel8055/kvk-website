import { cache } from 'react';
import Navbar from '@/app/components/Navbar';
import Footer from '@/app/components/Footer';
import { prisma } from '@/lib/prisma';
import MaintenanceView from '@/components/shared/MaintenanceView';
import ScrollToTop from '@/app/components/shared/ScrollToTop';

export const revalidate = 10; // Enable ISR for global settings

const getGlobalSettings = cache(async () => {
  try {
    const [headerSetting, footerSetting, appSettingsRecord] = await Promise.all([
      prisma.setting.findUnique({ where: { key: 'global_header' } }),
      prisma.setting.findUnique({ where: { key: 'global_footer' } }),
      prisma.setting.findUnique({ where: { key: 'app_settings' } }),
    ]);

    const appSettings = appSettingsRecord ? JSON.parse(appSettingsRecord.value) : {};

    const defaultHeader = {
      siteName: '',
      logoUrl: '',
      navLinks: [],
      ctaLabel: '',
      ctaUrl: '',
    };

    const defaultFooter = {
      tagline: '',
      copyright: '',
      columns: [],
      socials: [],
    };

    return {
      header: headerSetting ? JSON.parse(headerSetting.value) : defaultHeader,
      footer: footerSetting ? JSON.parse(footerSetting.value) : defaultFooter,
      maintenanceMode: appSettings.maintenanceMode === true,
      maintenanceMessage: appSettings.maintenanceMessage || 'We are currently undergoing scheduled maintenance. Please check back soon.',
      siteName: appSettings.siteName || 'KVK Mehsana',
      defaultMetaTitle: appSettings.defaultMetaTitle || 'KVK Mehsana | Krishi Vigyan Kendra, Mehsana',
      defaultMetaDescription: appSettings.defaultMetaDescription || 'Official Website of Krishi Vigyan Kendra, Mehsana (ICAR). Sponsored by Indian Council of Agricultural Research, New Delhi.',
    };
  } catch (err) {
    console.error('Failed to get global settings', err);
    return { header: null, footer: null, maintenanceMode: false, maintenanceMessage: '', siteName: '', defaultMetaTitle: '', defaultMetaDescription: '' };
  }
});

export async function generateMetadata() {
  const { defaultMetaTitle, defaultMetaDescription, siteName } = await getGlobalSettings();
  return {
    title: {
      template: `%s | ${siteName}`,
      default: defaultMetaTitle,
    },
    description: defaultMetaDescription,
  };
}

export default async function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { header, footer, maintenanceMode, maintenanceMessage } = await getGlobalSettings();
  const logoUrl = header?.logoUrl || '';
  // Determine if logo is a local upload (for preload as image vs external)
  const isLocalLogo = logoUrl.startsWith('/uploads/') || logoUrl.startsWith('/assets/');

  if (maintenanceMode) {
    return (
      <main className="min-h-screen bg-[#F8FAFC]">
        <MaintenanceView pageTitle="Website" isHome message={maintenanceMessage} />
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--warm-white)] text-[var(--midnight-navy)]">
      <ScrollToTop />
      {/*
        LCP PRELOAD: Emit a <link rel="preload"> for the logo in the SSR HTML <head>.
        This tells the browser to start fetching the logo immediately — before any JS
        runs — reducing LCP by up to 1-2 seconds on mobile.
        Next.js hoists <link> elements from layout JSX into <head> automatically.
      */}
      {logoUrl && (
        <link
          rel="preload"
          as="image"
          href={logoUrl}
        />
      )}
      <Navbar headerData={header} />
      {children}
      <Footer footerData={footer} />
    </div>
  );
}
