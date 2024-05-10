import classes from "./Header.module.css";

function Header() {
  return (
    <div>
      <header className={classes.header}>
        <nav>
          <div>logo</div>
          <ul>
            <li>
              <a href="#">Home</a>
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
          <div>
            <p>SINO</p>
            <p>PROFILE</p>
          </div>
        </nav>
      </header>
    </div>
  );
}

export default Header;
