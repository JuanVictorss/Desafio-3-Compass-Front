import classes from "./Header.module.css";

function Header() {
  return (
    <div>
      <header className={classes.header}>
        <nav>
          <div>
            <a href="#">
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Header/Logo+(1).svg"
                alt=""
              />
            </a>
          </div>
          <ul>
            <li>
              <a className={classes.home} href="#">
                Home
              </a>
            </li>
            <li>
              <a href="#">Getting a Taxi</a>
            </li>
            <li>
              <a href="#">Mobile App</a>
            </li>
            <li>
              <a href="#">Contact Us</a>
            </li>
          </ul>
          <div className={classes.icones}>
            <a href="google.com">
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Header/bell-icon.svg"
                alt=""
              />
            </a>

            <div className={classes.separador}></div>

            <a href="google.com">
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Header/user-avatar.svg"
                alt=""
              />
            </a>
          </div>
        </nav>
      </header>
    </div>
  );
}

export default Header;
