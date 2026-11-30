"use client";

export default function Error({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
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
        <h1 style={{ fontSize: "1.5rem", margin: "0 0 1rem" }}>Something went wrong.</h1>
        <button
          type="button"
          onClick={() => retry()}
          style={{
            padding: "0.5rem 1rem",
            background: "#221a10",
            color: "#f6f1e8",
            border: 0,
            borderRadius: 8,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </div>
    </main>
  );
}
