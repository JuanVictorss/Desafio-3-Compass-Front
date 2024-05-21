import { useState, ChangeEvent, FormEvent } from "react";
import classes from "./SectionC.module.css";

const SectionC = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "Brasil",
    city: "Natal",
    referralCode: "",
    ownCar: false,
    carTypes: [] as string[],
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      if (name === "ownCar") {
        setFormData((prevState) => ({
          ...prevState,
          ownCar: (e.target as HTMLInputElement).checked,
        }));
      } else {
        const carType = value;
        setFormData((prevState) => {
          const newCarTypes = (e.target as HTMLInputElement).checked
            ? [...prevState.carTypes, carType]
            : prevState.carTypes.filter((type) => type !== carType);
          return { ...prevState, carTypes: newCarTypes };
        });
      }
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    console.log("handlesubmit chamado AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");
    try {
      const response = await fetch("http://localhost:5000/api/submit-form", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        console.log("Data submitted successfully");
        setSubmitted(true);
      } else {
        console.error("Error submitting data");
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div>
      <section>
        {!submitted ? (
          <div className={classes.sectionC}>
            <div className={classes.texto}>
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Popup+image.svg"
                alt=""
              />
              <div>
                <h1>Drive with MyRide</h1>
                <h2>
                  Register as a driver using the form below. Our team will
                  assess and get back to you within 48 hours.
                </h2>
              </div>
            </div>
            <form onSubmit={handleSubmit} className={classes.formulario}>
              <div className={classes.nome}>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={classes.ea}>
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <label htmlFor="" className={classes.country}>
                <p>Country</p>
                <select
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                >
                  <option value="Brasil">Brasil</option>
                  <option value="Spain">Spain</option>
                  <option value="USA">USA</option>
                </select>
              </label>
              <select name="city" value={formData.city} onChange={handleChange}>
                <option value="Natal">Natal</option>
                <option value="Recife">Recife</option>
              </select>
              <div className={classes.ea}>
                <input
                  type="text"
                  name="referralCode"
                  placeholder="Referral Code"
                  value={formData.referralCode}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className={classes.check}>
                <p>I drive my own car</p>
                <label className={classes.switch}>
                  <input
                    type="checkbox"
                    name="ownCar"
                    checked={formData.ownCar}
                    onChange={handleChange}
                  />
                  <span className={classes.slider}></span>
                </label>
              </div>
              <p>Select your car type</p>
              <div className={classes.checkboxCont}>
                <label className={classes.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="carType"
                    value="Luxury Car"
                    checked={formData.carTypes.includes("Luxury Car")}
                    onChange={handleChange}
                  />
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Vector.svg"
                    alt="Imagem 1"
                    className={classes.checkboxImg}
                  />
                  <p>Luxury Car</p>
                </label>
                <label className={classes.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="carType"
                    value="Semi Luxury"
                    checked={formData.carTypes.includes("Semi Luxury")}
                    onChange={handleChange}
                  />
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Card+Image+(4).svg"
                    alt="Imagem 2"
                    className={classes.checkboxImg}
                  />
                  <p>Semi Luxury</p>
                </label>
                <label className={classes.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="carType"
                    value="SUV/Van"
                    checked={formData.carTypes.includes("SUV/Van")}
                    onChange={handleChange}
                  />
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Card+Image+(5).svg"
                    alt="Imagem 3"
                    className={classes.checkboxImg}
                  />
                  <p>SUV/Van</p>
                </label>
                <label className={classes.checkboxLabel}>
                  <input
                    type="checkbox"
                    name="carType"
                    value="Sedan"
                    checked={formData.carTypes.includes("Sedan")}
                    onChange={handleChange}
                  />
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/Card+Image+(6).svg"
                    alt="Imagem 4"
                    className={classes.checkboxImg}
                  />
                  <p>Sedan</p>
                </label>
              </div>
              <button type="submit">Submit</button>
            </form>
          </div>
        ) : (
          <div className={classes.confirma}>
            <img
              src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+3/check+icon+1.svg"
              alt=""
            />
            <h1>Welcome, Driver</h1>
          </div>
        )}
      </section>
    </div>
  );
};

export default SectionC;
