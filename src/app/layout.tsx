import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({ subsets: ["latin"] });

export async function generateMetadata() {

  const keywords = ['Jonas Nogueira de Oliveira', 'Jonas Oliveira', 'Engenheiro de Software', 'Full Stack Software Engineer', 'Desenvolvedor Full Stack', 'Node.js', 'TypeScript', 'NestJS', 'Next.js', 'React', 'Angular', '.NET', 'Azure', 'IA aplicada'];

  return {
    metadataBase: new URL('https://www.jonasdev.com.br/'),
    title: 'Jonas Oliveira - Engenheiro de Software Full Stack',
    description: 'Portfólio de Jonas Oliveira, Engenheiro de Software Full Stack (Node.js, TypeScript, NestJS, Next.js, React, Angular, .NET e Azure). Sistemas que cortam custo e aceleram processos, com IA aplicada.',
    generator: 'Jonas Oliveira - Engenheiro de Software Full Stack',
    applicationName: 'Jonas Oliveira - Engenheiro de Software Full Stack',
    referrer: 'origin-when-cross-origin',
    keywords: keywords,
    authors: [
      {
        name: 'Jonas Oliveira',
        url: 'https://www.jonasdev.com.br/'
      }
    ],
    creator: 'Jonas Oliveira',
    publisher: 'Jonas Oliveira',
    openGraph: {
      title: 'Jonas Oliveira',
      description: 'Portfólio de Jonas Oliveira, Engenheiro de Software Full Stack (Node.js, TypeScript, NestJS, Next.js, React, Angular, .NET e Azure). Sistemas que cortam custo e aceleram processos, com IA aplicada.',
      url: 'https://www.jonasdev.com.br/',
      siteName: 'Jonas Oliveira - Engenheiro de Software Full Stack',
      images: [
        {
          url: '/preview.png',
          width: 800,
          height: 600,
          alt: 'Jonas Oliveira - Engenheiro de Software Full Stack'
        },
        {
          url: '/preview.png',
          width: 1800,
          height: 1600,
          alt: 'Jonas Oliveira - Engenheiro de Software Full Stack'
        }
      ],
      locale: 'pt_BR',
      type: 'website'
    },
    icons: {
      icon: 'favicon.ico',
      shortcut: 'favicon.ico',
      apple: "favicon.ico",
      other: {
        rel: "/images/logos/" + process.env.SEO_LOGO || 'apple-touch-icon-precomposed',
        url: "favicon.ico"
      }
    }
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className={inter.className}>
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
