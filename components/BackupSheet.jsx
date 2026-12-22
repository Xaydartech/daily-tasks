export default function BackupSheet() {
  return (
    <dialog id="backup" aria-labelledby="bkT">
      <div className="in">
        <div className="dh">
          <h2 id="bkT">
            {"Backup"}
          </h2>
          <button className="ib close" aria-label="Close" />
        </div>
        <p className="sub">
          {"Your backup holds every task, your history and your settings."}
        </p>
        <button className="big" id="bkCopy" style={{ marginTop: "16px" }}>
          {"Copy my backup"}
        </button>
        <label className="f">
          {"Restore from a backup"}
          <textarea id="bkText" rows="5" placeholder="Paste a backup here" />
        </label>
        <p className="err" id="bkErr" role="alert" />
        <button className="big soft" id="bkGo">
          {"Restore"}
        </button>
      </div>
    </dialog>
  );
}
