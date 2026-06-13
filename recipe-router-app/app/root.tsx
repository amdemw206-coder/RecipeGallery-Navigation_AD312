import { Link, Outlet, Scripts, ScrollRestoration, Meta, Links } from "react-router";

export default function App() {
  return (
    <html lang="en">
      <head>
        <Meta />
        <Links />
      </head>
      <body>
        {/* Navigation Bar */}
        <nav style={{ padding: "10px", background: "#f0f0f0", marginBottom: "20px" }}>
          <Link to="/" style={{ marginRight: "15px" }}>Home</Link>
          <Link to="/gallery">Gallery</Link>
        </nav>

        {/* This is where your individual pages will render */}
        <main style={{ padding: "0 10px" }}>
          <Outlet />
        </main>

        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}
