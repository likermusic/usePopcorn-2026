import { useState } from "react";

export default function Box({ children }) {
  const [btnValue, setBtnValue] = useState("–");

  function changeContentVisibility() {
    if (btnValue === "–") {
      setBtnValue("+");
    } else {
      setBtnValue("–");
    }
  }

  return (
    <div className="box">
      <button className="btn-toggle" onClick={changeContentVisibility}>
        {btnValue}
      </button>
      {btnValue === "–" ? children : null}
    </div>
  );
}
