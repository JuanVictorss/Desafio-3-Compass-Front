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
            <a href="">About Us</a>
          </li>
          <li>
            <a href="">News</a>
          </li>
          <li>
            <a href="">Careers</a>
          </li>
          <li>
            <a href="">How we work</a>
          </li>
        </ul>
      </div>
      <div className={classes.support}>
        <h1>Support</h1>
        <ul>
          <li>
            <a href="">FAQ</a>
          </li>
          <li>
            <a href="">US Office</a>
          </li>
          <li>
            <a href="">Asia Office</a>
          </li>
          <li>
            <a href="">Help Center</a>
          </li>
        </ul>
      </div>
      <div className={classes.more}>
        <h1>More</h1>
        <ul>
          <li>
            <a href="">Become a partner</a>
          </li>
          <li>
            <a href="">Partner Support</a>
          </li>
          <li>
            <a href="">Mobile app links</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
