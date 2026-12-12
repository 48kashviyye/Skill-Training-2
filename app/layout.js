export const metadata = {
  title: "Kashvi | Developer Portfolio",
  description: "Kashvi's developer portfolio.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
