export default function CustomiseSheet() {
  return (
    <dialog id="look" aria-labelledby="lkT">
      <div className="in">
        <div className="dh">
          <h2 id="lkT">
            {"Customise"}
          </h2>
          <button className="ib close" aria-label="Close" />
        </div>
        <h3>
          {"Colours"}
        </h3>
        <div id="lkPre" />
        <div id="lkCol" />
        <h3>
          {"Text size"}
        </h3>
        <div className="seg" id="lkFs">
          <button data-v="0.92">
            {"Small"}
          </button>
          <button data-v="1">
            {"Normal"}
          </button>
          <button data-v="1.1">
            {"Large"}
          </button>
          <button data-v="1.2">
            {"Largest"}
          </button>
        </div>
        <h3>
          {"Categories and icons"}
        </h3>
        <p className="sub">
          {"Tap one to rename it, change its icon or hide it."}
        </p>
        <div className="chips" id="lkCats" />
        <div id="lkOne" hidden>
          <label className="f" style={{ marginTop: "0" }}>
            {"Name"}
            <input id="lkName" maxLength="24" autoComplete="off" />
          </label>
          <div id="lkIcons" role="group" aria-label="Icon" />
          <label className="tg">
            <span>
              {"Show when adding tasks"}
            </span>
            <input type="checkbox" className="sw" id="lkOn" />
          </label>
        </div>
        <button className="big soft" id="lkReset">
          {"Reset colours and text size"}
        </button>
      </div>
    </dialog>
  );
}
