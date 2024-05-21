import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
import classes from "./Header.module.css";
function Header() {
    return (_jsx("div", { children: _jsx("header", { className: classes.header, children: _jsxs("nav", { children: [_jsx("div", { children: _jsx(Link, { to: "/erro", children: _jsx("img", { src: "https://pitobucket.s3.us-east-2.amazonaws.com/Header/Logo+(1).svg", alt: "" }) }) }), _jsxs("ul", { children: [_jsx("li", { children: _jsx(Link, { className: classes.home, to: "/erro", children: "Home" }) }), _jsx("li", { children: _jsx(Link, { to: "/erro", children: "Getting a Taxi" }) }), _jsx("li", { children: _jsx(Link, { to: "/erro", children: "Mobile App" }) }), _jsx("li", { children: _jsx(Link, { to: "/erro", children: "Contact Us" }) })] }), _jsxs("div", { className: classes.icones, children: [_jsx(Link, { to: "/erro", children: _jsx("img", { src: "https://pitobucket.s3.us-east-2.amazonaws.com/Header/bell-icon.svg", alt: "" }) }), _jsx("div", { className: classes.separador }), _jsx(Link, { to: "/erro", children: _jsx("img", { src: "https://pitobucket.s3.us-east-2.amazonaws.com/Header/user-avatar.svg", alt: "" }) })] })] }) }) }));
}
export default Header;
