/** Dark wrapper for the founder page, so its styles never touch page A. */
export default function WorkWithMeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      id="top"
      className="min-h-screen bg-night-bg font-sans text-night-text [color-scheme:dark]"
    >
      {children}
    </div>
  );
}
