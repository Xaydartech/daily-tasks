export default function Settings() {
  return (
    <section id="v-preferences" className="set" hidden>
      <div className="top">
        <h1>
          {"Settings"}
        </h1>
      </div>
      <div id="hostAccount" />
      <div id="hostPeople" />
      <p className="gt">
        {"Appearance"}
      </p>
      <div className="card">
        <ul>
          <li>
            <div>
              <b>
                {"Customise"}
              </b>
              <small>
                {"Colours, text size, categories and icons"}
              </small>
            </div>
            <button className="btn" id="cuBtn">
              {"Open"}
            </button>
          </li>
          <li className="wrap">
            <b>
              {"Theme"}
            </b>
            <div className="seg" data-set="theme">
              <button data-v="auto">
                {"Automatic"}
              </button>
              <button data-v="light">
                {"Light"}
              </button>
              <button data-v="dark">
                {"Dark"}
              </button>
            </div>
          </li>
          <li className="wrap">
            <b>
              {"Week starts on"}
            </b>
            <div className="seg" data-set="week">
              <button data-v="1">
                {"Monday"}
              </button>
              <button data-v="0">
                {"Sunday"}
              </button>
              <button data-v="6">
                {"Saturday"}
              </button>
            </div>
          </li>
        </ul>
      </div>
      <p className="gt">
        {"Reminders"}
      </p>
      <div className="card">
        <ul>
          <li>
            <div>
              <b id="lbR">
                {"Task reminders"}
              </b>
              <small id="rmText">
                {"Shown while this app is open"}
              </small>
            </div>
            <input type="checkbox" className="sw" id="setRemind" aria-labelledby="lbR" />
          </li>
          <li>
            <div>
              <b id="lbS">
                {"Sound"}
              </b>
              <small>
                {"A soft chime with each reminder"}
              </small>
            </div>
            <input type="checkbox" className="sw" id="setSound" aria-labelledby="lbS" />
          </li>
          <li id="ntRow">
            <div>
              <b>
                {"Device notifications"}
              </b>
              <small id="ntText" />
            </div>
            <button className="btn" id="ntBtn">
              {"Turn on"}
            </button>
          </li>
        </ul>
      </div>
      <p className="gt">
        {"Streaks"}
      </p>
      <div className="card">
        <ul>
          <li className="wrap">
            <b>
              {"A day counts when you complete"}
            </b>
            <div className="seg" data-set="goal">
              <button data-v="100">
                {"Every task"}
              </button>
              <button data-v="80">
                {"80%"}
              </button>
              <button data-v="50">
                {"Half"}
              </button>
            </div>
          </li>
        </ul>
      </div>
      <p className="gt">
        {"Sleep"}
      </p>
      <div className="card">
        <ul>
          <li className="wrap">
            <b>
              {"Nightly goal"}
            </b>
            <div className="seg" data-set="sg">
              <button data-v="6">
                {"6 h"}
              </button>
              <button data-v="7">
                {"7 h"}
              </button>
              <button data-v="8">
                {"8 h"}
              </button>
              <button data-v="9">
                {"9 h"}
              </button>
            </div>
          </li>
        </ul>
      </div>
      <p className="gt">
        {"Your data"}
      </p>
      <div className="card">
        <ul>
          <li>
            <div>
              <b id="svHead" />
              <small id="svText" />
            </div>
          </li>
          <li id="freshRow">
            <div>
              <b>
                {"Sample tasks"}
              </b>
              <small>
                {"Remove the samples, keep your own"}
              </small>
            </div>
            <button className="btn" id="fresh2">
              {"Remove"}
            </button>
          </li>
          <li>
            <div>
              <b>
                {"Backup"}
              </b>
              <small>
                {"Copy your data, or bring it in from another app"}
              </small>
            </div>
            <button className="btn" id="bkBtn">
              {"Open"}
            </button>
          </li>
          <li>
            <div>
              <b>
                {"Erase everything"}
              </b>
              <small>
                {"Tasks, history and streaks"}
              </small>
            </div>
            <button className="btn redt" id="wipe">
              {"Erase"}
            </button>
          </li>
        </ul>
      </div>
    </section>
  );
}
