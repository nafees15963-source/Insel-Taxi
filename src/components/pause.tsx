import { Pause as PauseZeichen, Play } from 'lucide-react';

export function Pause({
  angehalten,
  setAngehalten,
}: {
  angehalten: boolean;
  setAngehalten: (wert: boolean) => void;
}) {
  const Zeichen = angehalten ? Play : PauseZeichen;
  return (
    <button
      type="button"
      className="pause"
      aria-label={angehalten ? 'Animation fortsetzen' : 'Animation anhalten'}
      onClick={() => setAngehalten(!angehalten)}
    >
      <Zeichen size={20} strokeWidth={1.75} aria-hidden />
    </button>
  );
}
