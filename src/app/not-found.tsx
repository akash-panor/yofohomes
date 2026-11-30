import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100dvh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        textAlign: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div>
        <p style={{ fontSize: "0.875rem", opacity: 0.7 }}>404</p>
        <h1 style={{ fontSize: "1.5rem", margin: "0.5rem 0 1rem" }}>
          This page could not be found.
        </h1>
        <Link href="/" style={{ color: "#b08434" }}>
          Back to YoFo Homes
        </Link>
      </div>
    </main>
  );
}
