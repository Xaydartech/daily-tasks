export default function TaskSheet() {
  return (
    <dialog id="edit" aria-labelledby="eTitle">
      <form className="in" id="form" noValidate>
        <div className="dh">
          <h2 id="eTitle">
            {"New task"}
          </h2>
          <button type="button" className="ib close" aria-label="Close" />
        </div>
        <label className="f" style={{ marginTop: "0" }}>
          {"Name"}
          <input id="fName" maxLength="80" autoComplete="off" enterKeyHint="done" placeholder="What do you want to do?" />
        </label>
        <div className="f">
          <b>
            {"Category"}
          </b>
          <div className="chips" id="fCats" />
          <input id="fCatNew" aria-label="New category name" placeholder="Category name" maxLength="24" autoComplete="off" hidden />
        </div>
        <div className="duo">
          <label className="f">
            <span id="fTimeL">
              {"Time (optional)"}
            </span>
            <input id="fTime" type="time" />
          </label>
          <label className="f">
            <span id="fDateL">
              {"Date"}
            </span>
            <input id="fDate" type="date" />
          </label>
        </div>
        <div className="f">
          <b>
            {"Repeat"}
          </b>
          <div className="seg" id="fRep">
            <button type="button" data-v="once">
              {"Once"}
            </button>
            <button type="button" data-v="daily">
              {"Daily"}
            </button>
            <button type="button" data-v="weekly">
              {"Weekly"}
            </button>
            <button type="button" data-v="custom">
              {"Custom"}
            </button>
          </div>
          <div className="chips" id="fDays" role="group" aria-label="Days of the week" />
          <div className="duo" id="fEvery">
            <label className="f" style={{ marginTop: "12px" }}>
              {"Every"}
              <input id="fN" type="number" min="1" max="99" inputMode="numeric" defaultValue="2" />
            </label>
            <label className="f" style={{ marginTop: "12px" }}>
              {"Unit"}
              <select id="fUnit">
                <option value="d">
                  {"Days"}
                </option>
                <option value="w">
                  {"Weeks"}
                </option>
                <option value="m">
                  {"Months"}
                </option>
              </select>
            </label>
          </div>
        </div>
        <label className="f">
          {"Reminder"}
          <select id="fRem">
            <option value="">
              {"None"}
            </option>
            <option value="0">
              {"At the scheduled time"}
            </option>
            <option value="5">
              {"5 minutes before"}
            </option>
            <option value="15">
              {"15 minutes before"}
            </option>
            <option value="30">
              {"30 minutes before"}
            </option>
            <option value="60">
              {"1 hour before"}
            </option>
          </select>
        </label>
        <label className="kingrow">
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 7.500l4.700 3.700L12 4.500l4.300 6.700L21 7.500 19.200 17H4.800z" fill="currentColor" />
            <path d="M5 20.500h14" />
          </svg>
          <span>
            {"King task"}
            <small>
              {"Your most important task, always at the top"}
            </small>
          </span>
          <input type="checkbox" className="sw" id="fKing" />
        </label>
        <label className="kingrow cntrow">
          <svg className="i" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 8v8M8 12h8" />
          </svg>
          <span>
            {"Counter"}
            <small>
              {"Count repetitions towards a daily goal"}
            </small>
          </span>
          <input type="checkbox" className="sw" id="fCount" />
        </label>
        <div className="f" id="fInside">
          <b>
            {"Tasks inside this one"}
          </b>
          <div id="fSubs" />
          <div className="chips" id="fSug" />
          <button type="button" className="btn" id="fSubAdd">
            {"+ Add a small task"}
          </button>
        </div>
        <p className="err" id="fErr" role="alert" />
        <button className="big">
          {"Save task"}
        </button>
      </form>
    </dialog>
  );
}
