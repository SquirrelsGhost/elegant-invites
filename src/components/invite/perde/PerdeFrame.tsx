/** Fixed surround of the page: the lamp behind the cloth, the wooden frame and the fringed valance of the screen. */
export default function PerdeFrame() {
  return (
    <>
      <span className="hp-lamp" aria-hidden="true" />
      <div className="hp-frame" aria-hidden="true">
        <span className="hp-valance" />
      </div>
    </>
  );
}
