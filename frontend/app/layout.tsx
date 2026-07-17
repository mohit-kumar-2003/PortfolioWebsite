import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Senior Software Engineer & Product Architect | Portfolio',
  description: 'Full-stack portfolio showcasing web engineering, scalable system architecture, and cutting-edge digital experiences.',
  keywords: ['Software Engineer', 'Full Stack Developer', 'React', 'Next.js', 'Node.js', 'TypeScript', 'Portfolio'],
  authors: [{ name: 'Mohit Shah' }],
  openGraph: {
    title: 'Senior Software Engineer & Product Architect | Portfolio',
    description: 'High-performance web applications, scalable APIs, and modern design.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="bg-bgMain text-textPrimary font-body min-h-screen flex flex-col antialiased selection:bg-accentCyan/20 selection:text-accentCyan">
        {children}
      </body>
    </html>
  );
}
