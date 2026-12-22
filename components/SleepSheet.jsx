export default function SleepSheet() {
  return (
    <dialog id="sleep" aria-labelledby="zTitle">
      <form className="in" id="zForm" noValidate>
        <div className="dh">
          <h2 id="zTitle" />
          <button type="button" className="ib close" aria-label="Close" />
        </div>
        <div className="zs">
          <b className="num" id="zSum" />
          <p className="sub" id="zCmp" />
          <div className="bar">
            <i id="zBar" />
          </div>
        </div>
        <div className="duo">
          <label className="f">
            {"Went to bed"}
            <input id="zBed" type="time" />
          </label>
          <label className="f">
            {"Woke up"}
            <input id="zWake" type="time" />
          </label>
        </div>
        <p className="err" id="zErr" role="alert" />
        <button className="big">
          {"Save sleep"}
        </button>
        <button type="button" className="big soft" id="zGo">
          {"I’m going to sleep now"}
        </button>
        <button type="button" className="big soft redt" id="zDel">
          {"Remove this entry"}
        </button>
      </form>
    </dialog>
  );
}
