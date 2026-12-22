export default function Today() {
  return (
    <section id="v-today">
      <div className="top">
        <div>
          <h1 id="dTitle">
            {"Today"}
          </h1>
          <p className="sub" id="dDate" />
        </div>
        <button className="round" id="goToday" aria-label="Back to today" hidden />
        <button className="round dark" id="addTop" aria-label="Add a task" />
      </div>
      <div className="prog">
        <div>
          <span className="sub" id="pText" />
          <b className="num" id="pPct" />
        </div>
        <div className="bar" id="pBar" role="progressbar" aria-label="Tasks completed" aria-valuemin="0" aria-valuemax="100">
          <i style={{ width: "0" }} />
        </div>
      </div>
      <div className="card" id="rpBar" hidden>
        <p />
        <button className="btn" id="rpGet">
          {"Download"}
        </button>
        <button className="ib" id="rpNo" aria-label="Hide" />
      </div>
      <div className="card" id="bedBar" hidden>
        <p />
        <button className="btn" id="bedStop">
          {"Cancel"}
        </button>
        <button className="btn" id="bedWake">
          {"I’m awake"}
        </button>
      </div>
      <div className="stack">
        <div className="card">
          <div className="wk">
            <span id="wkLabel" />
            <button className="ib" id="wkPrev" aria-label="Previous week" />
            <button className="ib" id="wkNext" aria-label="Next week" />
          </div>
          <div className="strip" id="strip" />
          <ol className="tl" id="tl" />
          <div className="empty" id="tlEmpty" hidden>
            <b />
            <p className="sub" />
          </div>
          <div className="foot">
            <button id="addFoot">
              {"+ Add a task"}
            </button>
            <button id="ordBtn">
              {"Reorder"}
            </button>
          </div>
        </div>
      </div>
      <div className="note" id="demoNote" hidden>
        <p>
          {"These are sample tasks and history."}
        </p>
        <button id="fresh">
          {"Start fresh"}
        </button>
      </div>
    </section>
  );
}
