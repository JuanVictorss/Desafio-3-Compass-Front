import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, Outlet } from "react-router-dom";
import "./App.module.css";
const App = () => {
    return (_jsxs("div", { className: "app", children: [_jsx("nav", { children: _jsx("ul", { children: _jsx("li", { children: _jsx(Link, { to: "/" }) }) }) }), _jsx(Outlet, {})] }));
};
export default App;
