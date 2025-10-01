import React from "react";
import ProfileCard from "./Profilecard";
import Accordion from "./Accordion";
import Interests from "./Interests";
import AlertBox from "./AlertBox";


export default function SidebarLeft() {
  return (
    <div className="w3-col m3">
      <ProfileCard />
      <br />
      <Accordion />
      <br />
      <Interests />
      <br />
      <AlertBox />
    </div>
  );
}
