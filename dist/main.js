import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React from "react";
import ReactDOM from "react-dom";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./routes/Home";
import E404 from "./routes/E404";
import App from "./App";
ReactDOM.render(_jsx(React.StrictMode, { children: _jsx(Router, { children: _jsx(Routes, { children: _jsxs(Route, { path: "/", element: _jsx(App, {}), children: [_jsx(Route, { index: true, element: _jsx(Home, {}) }), _jsx(Route, { path: "erro", element: _jsx(E404, {}) })] }) }) }) }), document.getElementById("root"));
