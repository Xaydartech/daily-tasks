export default function Calendar() {
  return (
    <section id="v-calendar" hidden>
      <div className="mhead">
        <h1 className="mTitle" />
        <button className="ib mPrev" aria-label="Previous month" />
        <button className="ib mNext" aria-label="Next month" />
      </div>
      <div className="grid two">
        <div className="card">
          <div className="dow" id="dow" />
          <div className="cal" id="cal" />
          <div className="key">
            <span>
              <i style={{ background: "var(--done)" }} />
              {"Completed"}
            </span>
            <span>
              <i style={{ background: "var(--miss)" }} />
              {"Missed"}
            </span>
            <span>
              <i style={{ background: "var(--wait)" }} />
              {"Planned"}
            </span>
          </div>
        </div>
        <div className="card">
          <div className="hh">
            <div>
              <h2 id="hTitle" />
              <p className="sub" id="hSub" />
            </div>
            <button className="link" id="hOpen">
              {"Open day"}
            </button>
          </div>
          <ul className="hist" id="hist" />
        </div>
      </div>
    </section>
  );
}
