/** Wird bei jedem Seitenwechsel neu eingesetzt, so blendet die neue Seite weich ein. */
export default function Vorlage({ children }: { children: React.ReactNode }) {
  return <div className="seite">{children}</div>;
}
