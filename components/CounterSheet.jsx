export default function CounterSheet() {
  return (
    <dialog id="count" aria-labelledby="cTitle">
      <div className="in">
        <div className="dh">
          <div>
            <h2 id="cTitle" />
            <p className="sub" id="cDay" />
          </div>
          <button className="ib close" aria-label="Close" />
        </div>
        <div className="chips" id="cList" />
        <div id="cAdd" hidden>
          <div className="chips" id="cSug" />
          <div className="addr f">
            <input id="cNew" aria-label="Your own phrase" placeholder="Or type your own" maxLength="40" autoComplete="off" />
            <button type="button" className="btn" id="cAddBtn">
              {"Add"}
            </button>
          </div>
        </div>
        <button id="cTap">
          <svg viewBox="0 0 208 208" aria-hidden="true">
            <circle cx="104" cy="104" r="96" stroke="var(--soft)" />
            <circle id="cArc" cx="104" cy="104" r="96" transform="rotate(-90 104 104)" stroke="var(--done)" strokeLinecap="round" strokeDasharray="603" strokeDashoffset="603" />
          </svg>
          <span>
            <small id="cAr" lang="ar" dir="rtl" />
            <b className="num" id="cNum" />
            <small id="cOf" />
          </span>
        </button>
        <p id="cName" />
        <div id="cStep">
          <button className="btn" data-v="-1">
            {"−1"}
          </button>
          <button className="btn" data-v="10">
            {"+10"}
          </button>
          <button className="btn" data-v="33">
            {"+33"}
          </button>
          <button className="btn" data-v="100">
            {"+100"}
          </button>
        </div>
        <div className="duo">
          <label className="f">
            {"Count"}
            <input id="cSet" type="number" min="0" max="99999" inputMode="numeric" />
          </label>
          <label className="f">
            {"Daily goal"}
            <input id="cGoal" type="number" min="1" max="99999" inputMode="numeric" />
          </label>
        </div>
        <button className="big" id="cAll">
          {"Mark all goals reached"}
        </button>
        <div className="lnk">
          <button className="link" id="cMore">
            {"Task details"}
          </button>
          <button className="link redt" id="cDel">
            {"Remove phrase"}
          </button>
        </div>
      </div>
    </dialog>
  );
}
