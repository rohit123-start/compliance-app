import './globals.css';

export const metadata = {
  title: 'Compliance Platform | Cross-Border Compliance',
  description:
    'Streamline your cross-border regulatory compliance for US, India, and Singapore markets.',
  keywords: 'compliance, cross-border, US, India, Singapore, regulatory',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#06091a] antialiased">{children}</body>
    </html>
  );
}
