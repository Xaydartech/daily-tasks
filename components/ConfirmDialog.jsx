export default function ConfirmDialog() {
  return (
    <dialog id="ask" className="pop2" aria-labelledby="aTitle">
      <div className="in">
        <h2 id="aTitle" style={{ fontSize: "calc(22px*var(--fs,1))" }} />
        <p className="sub" id="aText" style={{ marginTop: "6px" }} />
        <div id="aOpts" />
        <button className="big redb" id="aYes" />
        <button className="big soft" id="aNo">
          {"Cancel"}
        </button>
      </div>
    </dialog>
  );
}
