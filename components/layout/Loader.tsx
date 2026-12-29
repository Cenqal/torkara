/** The Tòrkárà loader from the original design: wordmark with a bouncing period, a short message and a progress bar. */
export function Loader({ message = "Loading the marketplace" }: { message?: string }) {
  return (
    <div id="tkload" role="status" aria-live="polite">
      <div className="tk-logo" aria-hidden="true">Tòrkárà<span className="tk-dot" /></div>
      <div className="tk-msg" aria-hidden="true"><span>{message}</span><i>.</i><i>.</i><i>.</i></div>
      <div className="tk-bar" aria-hidden="true"><span /></div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
