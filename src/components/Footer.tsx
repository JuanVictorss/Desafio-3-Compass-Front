import { Link } from "react-router-dom";
import classes from "./Footer.module.css";

function Footer() {
  return (
    <footer>
      <div className={classes.pag}>
        <img
          src="https://pitobucket.s3.us-east-2.amazonaws.com/Footer/Logo.svg"
          alt=""
        />
        <p>MyRide Inc., 2nd Floor, New York, NY 10016</p>
        <ul>
          <li>
            <a href="https://www.facebook.com/compass.uol">
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Footer/Facebook.svg"
                alt=""
              />
            </a>
          </li>
          <li>
            <a href="https://www.instagram.com/compass.uol/">
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Footer/Instagram.svg"
                alt=""
              />
            </a>
          </li>
          <li>
            <a href="https://twitter.com/compassuol">
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Footer/Twitter.svg"
                alt=""
              />
            </a>
          </li>
        </ul>
      </div>
      <div className={classes.company}>
        <h1>Company</h1>
        <ul>
          <li>
            <Link to="/erro">About Us</Link>
          </li>
          <li>
            <Link to="/erro">News</Link>
          </li>
          <li>
            <Link to="/erro">Careers</Link>
          </li>
          <li>
            <Link to="/erro">How we work</Link>
          </li>
        </ul>
      </div>
      <div className={classes.support}>
        <h1>Support</h1>
        <ul>
          <li>
            <Link to="/erro">FAQ</Link>
          </li>
          <li>
            <Link to="/erro">US Office</Link>
          </li>
          <li>
            <Link to="/erro">Asia Office</Link>
          </li>
          <li>
            <Link to="/erro">Help Center</Link>
          </li>
        </ul>
      </div>
      <div className={classes.more}>
        <h1>More</h1>
        <ul>
          <li>
            <Link to="/erro">Become a partner</Link>
          </li>
          <li>
            <Link to="/erro">Partner Support</Link>
          </li>
          <li>
            <Link to="/erro">Mobile app links</Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
