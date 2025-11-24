import "./globals.css";
import "antd/dist/reset.css";

export const metadata = {
  title: "Assignment 32 – Client Fetch",
  description: "useEffect + Skeleton + Refresh Button",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          padding: 0,
          minHeight: "100vh",
          background: "#f5f5f5",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ flex: 1 }}>{children}</div>

        <footer
          style={{
            padding: 16,
            textAlign: "center",
            background: "white",
            borderTop: "1px solid #ddd",
            marginTop: 40,
          }}
        >
          Assignment 32 © {new Date().getFullYear()}
        </footer>
      </body>
    </html>
  );
}
