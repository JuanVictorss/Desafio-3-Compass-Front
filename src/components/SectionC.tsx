import classes from "./SectionC.module.css";

const SectionC = () => {
  return (
    <section>
      <div className={classes.sectionC}>
        <div className={classes.texto}>
          <img
            src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Popup+image.svg"
            alt=""
          />
          <div>
            <h1>Drive with MyRide</h1>
            <h2>
              Register as a driver using the form below. Our team will assess
              and get back to you within 48 hours.
            </h2>
          </div>
        </div>
        <div>
          <form action="" className={classes.formulario}>
            <div className={classes.nome}>
              <input type="text" placeholder="First Name" />
              <input type="text" placeholder="Last Name" />
            </div>
            <input type="email" placeholder="Email Adress" />
            <input type="text" placeholder="Country" />
            <input type="text" placeholder="City" />
            <input type="text" placeholder="Referral Code" />
            <div className={classes.check}>
              <p>I drive my own car</p>
              <label className={classes.switch}>
                <input type="checkbox" />
                <span className={classes.slider}></span>
              </label>
            </div>
            <p>Select your car type</p>
            <div className={classes.type}>
              <input type="checkbox" name="" id="" />
              <input type="checkbox" name="" id="" />
              <input type="checkbox" name="" id="" />
              <input type="checkbox" name="" id="" />
            </div>
            <button>Submit</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SectionC;
