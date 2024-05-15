function Footer() {
  return (
    <footer>
      <div>
        <img
          src="https://pitobucket.s3.us-east-2.amazonaws.com/Footer/Logo.svg"
          alt=""
        />
        <p>MyRide Inc., 2nd Floor, New York, NY 10016</p>
      </div>
      <div>
        <ul className="Company">
          <li>About Us</li>
          <li>News</li>
          <li>Careers</li>
          <li>How we work</li>
        </ul>
        <ul className="Support">
          <li>FAQ</li>
          <li>US Office</li>
          <li>Asia Office</li>
          <li>Help Center</li>
        </ul>
        <ul className="More">
          <li>Become a partner</li>
          <li>Partner Support</li>
          <li>Mobile app links</li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
