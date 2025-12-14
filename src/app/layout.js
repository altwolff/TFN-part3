import './globals.css';

export const metadata = {
  title: 'Library Management System',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <div id="toast-root"></div>
      </body>
    </html>
  );
}
