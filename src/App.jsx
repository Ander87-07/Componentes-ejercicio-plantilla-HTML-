import React from "react";
import Navbar from "./components/Navbar";
import SidebarLeft from "./components/SidebarLeft";
import SidebarRight from "./components/SidebarRight";
import StatusBox from "./components/StatusBox";
import Post from "./components/Post";
import Accordion from "./components/Accordion";
import AlertBox from "./components/AlertBox";
import ProfileCard from "./components/Profilecard";
import Interests from "./components/Interests";
import Footer from "./components/Footer"; 


function App() {
  return (
    <div className="App">
      <Navbar />
      <div className="w3-row">
        <SidebarLeft />
        
        <div className="w3-col m7">
          <StatusBox />
          <Post />
          <Accordion />
          <AlertBox />
        </div>

        <SidebarRight>
          <ProfileCard />
          <Interests />
        </SidebarRight>
      </div>
      <Footer />
    </div>
  );
}


export default App;
