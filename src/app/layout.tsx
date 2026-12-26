// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-var.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

const plusJakarta = localFont({
  src: "./fonts/plus-jakarta-sans-var.woff2",
  weight: "600 800",
  display: "swap",
  variable: "--font-plus-jakarta",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-var.woff2",
  weight: "400 700",
  display: "swap",
  variable: "--font-jetbrains-mono",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#05070D" },
    { media: "(prefers-color-scheme: light)", color: "#F4F7FC" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nbstechsolutions.com"),
  title: "NBS Tech Solutions | Web, Software & AI Engineering Studio",
  description:
    "NBS Tech Solutions builds scalable web applications, software systems, and applied AI solutions. Powered by three specialist engineers in Full-Stack, AI/ML, and Real-Time Systems.",
  keywords: [
    "NBS Tech Solutions",
    "Web Development",
    "Software Development",
    "AI Solutions",
    "Full-Stack",
    "Next.js",
    "React",
    "Python",
    "Satish Reddy",
    "Bhovan Chandra",
    "Kota Naveen",
  ],
  authors: [
    { name: "Satish Reddy" },
    { name: "Kokkiligadda Bhovan Chandra" },
    { name: "Kota Naveen" },
  ],
  openGraph: {
    title: "NBS Tech Solutions | Web, Software & AI Engineering Studio",
    description:
      "We design, engineer, and deploy modern web, software, and applied AI systems built for scale.",
    url: "https://nbstechsolutions.com",
    siteName: "NBS Tech Solutions",
    images: [
      {
        url: "/images/team-hero.jpg",
        width: 1536,
        height: 1024,
        alt: "NBS Tech Solutions Founders: Satish Reddy, Bhovan Chandra, Kota Naveen",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "NBS Tech Solutions | Web, Software & AI Engineering Studio",
    description:
      "We design, engineer, and deploy modern web, software, and applied AI systems built for scale.",
    images: ["/images/team-hero.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('nbs_theme');
    var root = document.documentElement;
    if (stored === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "NBS Tech Solutions",
              url: "https://nbstechsolutions.com",
              logo: "https://nbstechsolutions.com/images/logo.png",
              email: "nbstechsolutions3@gmail.com",
              telephone: "+917989335763",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Vijayawada",
                addressRegion: "Andhra Pradesh",
                addressCountry: "IN",
              },
              description:
                "NBS Tech Solutions builds scalable web applications, software systems, and applied AI solutions. Powered by a three-member engineering team in Full-Stack, AI/ML, and Software Architecture.",
              sameAs: [
                "https://www.linkedin.com/in/naveen-kota-595924378/",
                "https://linkedin.com/in/bhovanchandarkokkiligadda",
                "https://www.linkedin.com/in/bayana-sathish-reddy",
                "https://github.com/Naveen798933",
              ],
              founder: [
                { "@type": "Person", name: "Kota Naveen", jobTitle: "Full-Stack Web Developer" },
                {
                  "@type": "Person",
                  name: "Kokkiligadda Bhovan Chandra",
                  jobTitle: "Trainee Software Engineer & Full-Stack Developer",
                },
                { "@type": "Person", name: "Satish Reddy", jobTitle: "AI Analyst & Python Developer" },
              ],
            }),
          }}
        />
      </head>
      <body className="bg-[var(--bg-primary)] text-[var(--text-primary)] font-sans min-h-screen selection:bg-[#2E6BFF]/30 selection:text-white antialiased">
        {children}
      </body>
    </html>
  );
}
