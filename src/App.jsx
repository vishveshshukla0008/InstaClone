import React from "react";
import "./App.scss";
import LeftSidebar from "./components/LeftSidebar";
import RightSidebar from "./components/RightSidebar";

const App = () => {
  return (
    <main>
      <LeftSidebar />
      <div className="dynamic"></div>
      <RightSidebar />
    </main>
  );
};

export default App;
