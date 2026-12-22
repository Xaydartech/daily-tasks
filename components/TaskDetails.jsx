export default function TaskDetails() {
  return (
    <dialog id="info" aria-labelledby="iTitle">
      <div className="in">
        <div className="dh">
          <h2 id="iTitle" style={{ overflowWrap: "anywhere" }} />
          <button className="ib close" aria-label="Close" />
        </div>
        <div className="facts" id="iFacts" />
        <div id="iPast" style={{ marginTop: "22px" }} />
        <button className="big" id="iToggle" />
        <button className="big soft" id="iEdit">
          {"Edit task"}
        </button>
        <button className="big soft redt" id="iDel">
          {"Delete task"}
        </button>
      </div>
    </dialog>
  );
}
