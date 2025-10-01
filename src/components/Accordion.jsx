import React, { useState } from "react";

export default function Accordion() {
  const [open, setOpen] = useState(null);

  const toggle = (id) => {
    setOpen(open === id ? null : id);
  };

  return (
    <div className="w3-card w3-round">
      <div className="w3-white">
        <button
          onClick={() => toggle("groups")}
          className={`w3-button w3-block w3-theme-l1 w3-left-align ${
            open === "groups" ? "w3-theme-d1" : ""
          }`}
        >
          <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> My
          Groups
        </button>
        {open === "groups" && (
          <div className="w3-container">
            <p>Some text..</p>
          </div>
        )}

        <button
          onClick={() => toggle("events")}
          className={`w3-button w3-block w3-theme-l1 w3-left-align ${
            open === "events" ? "w3-theme-d1" : ""
          }`}
        >
          <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> My
          Events
        </button>
        {open === "events" && (
          <div className="w3-container">
            <p>Some other text..</p>
          </div>
        )}

        <button
          onClick={() => toggle("photos")}
          className={`w3-button w3-block w3-theme-l1 w3-left-align ${
            open === "photos" ? "w3-theme-d1" : ""
          }`}
        >
          <i className="fa fa-users fa-fw w3-margin-right"></i> My Photos
        </button>
        {open === "photos" && (
          <div className="w3-container">
            <div className="w3-row-padding">
              <br />
              {[
                "lights.jpg",
                "nature.jpg",
                "mountains.jpg",
                "forest.jpg",
                "nature.jpg",
                "snow.jpg",
              ].map((img, i) => (
                <div key={i} className="w3-half">
                  <img
                    src={`https://www.w3schools.com/w3images/${img}`}
                    alt="Gallery"
                    style={{ width: "100%" }}
                    className="w3-margin-bottom"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
