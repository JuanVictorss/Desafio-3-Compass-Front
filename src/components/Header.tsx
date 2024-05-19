import { Link } from "react-router-dom";
import classes from "./Header.module.css";

function Header() {
  return (
    <div>
      <header className={classes.header}>
        <nav>
          <div>
            <Link to="/erro">
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Header/Logo+(1).svg"
                alt=""
              />
            </Link>
          </div>
          <ul>
            <li>
              <Link className={classes.home} to="/erro">
                Home
              </Link>
            </li>
            <li>
              <Link to="/erro">Getting a Taxi</Link>
            </li>
            <li>
              <Link to="/erro">Mobile App</Link>
            </li>
            <li>
              <Link to="/erro">Contact Us</Link>
            </li>
          </ul>
          <div className={classes.icones}>
            <Link to="/erro">
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Header/bell-icon.svg"
                alt=""
              />
            </Link>

            <div className={classes.separador}></div>

            <Link to="/erro">
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Header/user-avatar.svg"
                alt=""
              />
            </Link>
          </div>
        </nav>
      </header>
    </div>
  );
}
export default Header;
