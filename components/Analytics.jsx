export default function Analytics() {
  return (
    <section id="v-analytics" hidden>
      <div className="mhead">
        <h1 className="mTitle" />
        <button className="ib mPrev" aria-label="Previous month" />
        <button className="ib mNext" aria-label="Next month" />
      </div>
      <div className="card" id="xlCard">
        <div>
          <b>
            {"Excel report"}
          </b>
          <p className="sub" id="xlText" />
        </div>
        <button className="btn" id="xlBtn">
          {"Download"}
        </button>
      </div>
      <div className="grid two">
        <div className="grid">
          <div className="card">
            <div className="hero">
              <svg viewBox="0 0 138 138" role="img" id="ring">
                <circle cx="69" cy="69" r="60" stroke="var(--soft)" />
                <circle className="arc" cx="69" cy="69" r="60" transform="rotate(-90 69 69)" strokeDasharray="377" strokeDashoffset="377" />
                <text x="69" y="78" />
              </svg>
              <dl>
                <div>
                  <dt>
                    <i style={{ background: "var(--done)" }} />
                    {"Completed"}
                  </dt>
                  <dd className="num" id="aDone" />
                </div>
                <div>
                  <dt>
                    <i style={{ background: "var(--miss)" }} />
                    {"Missed"}
                  </dt>
                  <dd className="num" id="aMiss" />
                </div>
              </dl>
            </div>
            <p className="sub" id="aCmp" style={{ marginTop: "14px" }} />
          </div>
          <div className="card streaks">
            <dl>
              <dt>
                {"Current streak"}
              </dt>
              <dd className="num" id="sNow" />
            </dl>
            <dl>
              <dt>
                {"Longest streak"}
              </dt>
              <dd className="num" id="sMax" />
            </dl>
          </div>
          <div className="card">
            <div className="hh">
              <h2>
                {"Completed and missed"}
              </h2>
            </div>
            <div className="seg" id="range" style={{ marginTop: "14px" }}>
              <button data-v="d">
                {"This month"}
              </button>
              <button data-v="m">
                {"Six months"}
              </button>
            </div>
            <svg id="chart" role="img" tabIndex="0" />
            <div className="key" style={{ marginTop: "4px" }}>
              <span>
                <i style={{ background: "var(--done)" }} />
                {"Completed"}
              </span>
              <span>
                <i style={{ background: "repeating-linear-gradient(45deg,var(--miss) 0 3px,#f3b9b9 3px 4.5px)" }} />
                {"Missed"}
              </span>
            </div>
            <div id="read" aria-live="polite" />
          </div>
        </div>
        <div className="grid">
          <div className="card">
            <h2>
              {"Best and worst days"}
            </h2>
            <p className="sub" id="bwText" style={{ marginTop: "4px" }} />
            <div className="days" id="days" />
          </div>
          <div className="card" id="ctCard" hidden>
            <h2>
              {"Counts"}
            </h2>
            <dd className="num" id="ctSum" style={{ fontSize: "calc(32px*var(--fs,1))", marginTop: "10px" }} />
            <p className="sub" id="ctSub" />
            <ul className="rate" id="ctList" />
          </div>
          <div className="card" id="slCard" hidden>
            <div className="hh">
              <h2>
                {"Sleep"}
              </h2>
            </div>
            <dd className="num" id="slAvg" style={{ fontSize: "calc(32px*var(--fs,1))", marginTop: "10px" }} />
            <p className="sub" id="slSub" />
            <div id="nights" />
            <div id="nAxis" aria-hidden="true" />
            <p className="sub" id="nRead" aria-live="polite" />
            <div className="bw">
              <div>
                <dt>
                  {"Usual bedtime"}
                </dt>
                <b className="num" id="slBed" />
              </div>
              <div>
                <dt>
                  {"Usual wake time"}
                </dt>
                <b className="num" id="slWake" />
              </div>
            </div>
          </div>
          <div className="card">
            <h2>
              {"Task completion"}
            </h2>
            <ul className="rate" id="rates" />
          </div>
        </div>
      </div>
    </section>
  );
}
