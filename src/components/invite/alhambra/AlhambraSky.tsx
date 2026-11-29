/** The fixed backdrop: sapphire night, two layers of stars, moon glow and a faint star-pattern plaster relief. */
export default function AlhambraSky() {
  return (
    <div className="as-sky" aria-hidden="true">
      <span className="as-sky-stars" />
      <span className="as-sky-stars as-sky-stars-far" />
      <span className="as-sky-moonglow" />
      <span className="as-sky-relief" />
    </div>
  );
}
