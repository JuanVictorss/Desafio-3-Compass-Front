import React from "react";
import { Link, Outlet } from "react-router-dom";
import "./App.module.css";

const App: React.FC = () => {
  return (
    <div className="app">
      <nav>
        <ul>
          <li>
            <Link to="/"></Link>
          </li>
        </ul>
      </nav>
      <Outlet />
    </div>
  );
};

export default App;
