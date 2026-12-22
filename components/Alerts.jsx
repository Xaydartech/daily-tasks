export default function Alerts() {
  return (
    <>
      <div id="toast" role="status">
        <p />
        <button hidden>
          {"Undo"}
        </button>
      </div>
      <div id="rem" className="card" role="alert">
        <b />
        <p className="sub" />
        <div>
          <button className="btn" id="rSnooze">
            {"In 10 min"}
          </button>
          <button className="btn" id="rClose">
            {"Dismiss"}
          </button>
          <button className="btn" id="rDone" style={{ background: "var(--done)", color: "#0c2616" }}>
            {"Done"}
          </button>
        </div>
      </div>
    </>
  );
}
