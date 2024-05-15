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
            <div className={classes.ea}>
              <input type="email" placeholder="Email Adress" />
            </div>
            <label htmlFor="" className={classes.country}>
              <p>Country</p>
              <select name="country" id="">
                <option value="Brasil">Brasil</option>
                <option value="Spain">Spain</option>
                <option value="USA">USA</option>
              </select>
            </label>
            <select name="city" id="">
              <option value="Natal">Natal</option>
              <option value="Recife">Recife</option>
            </select>
            <div className={classes.ea}>
              <input type="text" placeholder="Referral Code" />
            </div>
            <div className={classes.check}>
              <p>I drive my own car</p>
              <label className={classes.switch}>
                <input type="checkbox" />
                <span className={classes.slider}></span>
              </label>
            </div>
            <p>Select your car type</p>

            <div className={classes.checkboxCont}>
              <label className={classes.checkboxLabel}>
                <input type="checkbox" className={classes.checkboxIn} />
                <img
                  src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Vector.svg"
                  alt="Imagem 1"
                  className={classes.checkboxImg}
                />
                <p>Luxury Car</p>
              </label>
              <label className={classes.checkboxLabel}>
                <input type="checkbox" className={classes.checkboxIn} />
                <img
                  src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Card+Image+(4).svg"
                  alt="Imagem 2"
                  className={classes.checkboxImg}
                />
                <p>Semi Luxury</p>
              </label>
              <label className={classes.checkboxLabel}>
                <input type="checkbox" className={classes.checkboxIn} />
                <img
                  src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Card+Image+(5).svg"
                  alt="Imagem 3"
                  className={classes.checkboxImg}
                />
                <p>SUV/Van</p>
              </label>
              <label className={classes.checkboxLabel}>
                <input type="checkbox" className={classes.checkboxIn} />
                <img
                  src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Card+Image+(6).svg"
                  alt="Imagem 4"
                  className={classes.checkboxImg}
                />
                <p>Sedan</p>
              </label>
            </div>
            <button>Submit</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SectionC;
