import classes from "./Main.module.css";

const Main = () => {
  return (
    <div>
      <main className={classes.main}>
        <section>
          <div className={classes.sectionA}>
            <div className={classes.imagem}>
              <img
                src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+1/Image.svg"
                alt=""
              />
            </div>
            <div className={classes.texto}>
              <div>
                <p>NEED A RIDE?</p>
                <h1>Book with myRIDE now!</h1>
              </div>
              <div className={classes.formulario}>
                <form action="">
                  <p>Find a ride now</p>

                  <input type="text" placeholder="Current Location" />

                  <input type="text" />
                  <button type="submit">FIND A DRIVER</button>
                </form>
              </div>
            </div>
          </div>
        </section>
        <section className={classes.sectionB}>
          <div>
            <h1>Why should you ride with us?</h1>
            <h2>Best in class rides</h2>
            <div className={classes.carros}>
              <li>
                <ul>
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+2/card+image.svg"
                    alt=""
                  />
                  <h1>Basic</h1>
                  <p>
                    The best balance of price and comfort. You will not go wrong
                    with our basic rides.
                  </p>
                </ul>
                <ul>
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+2/card+image+(1).svg"
                    alt=""
                  />
                  <h1>Comfort</h1>
                  <p>
                    If comfort is your priority, this is the ride for you. It’s
                    spacious and packed with features.
                  </p>
                </ul>
                <ul>
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+2/card+image+(2).svg"
                    alt=""
                  />
                  <h1>Business</h1>
                  <p>
                    Do you want to travel around the city in style? Make sure to
                    select or business class rides.
                  </p>
                </ul>
                <ul>
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+2/card+image+(3).svg"
                    alt=""
                  />
                  <h1>Deluxe</h1>
                  <p>
                    The best ride for luxury and comfort. No compromises here.
                    You’ll surely get what you pay for.
                  </p>
                </ul>
              </li>
            </div>
          </div>
        </section>
        <section className={classes.sectionC}>section 3</section>
      </main>
    </div>
  );
};

export default Main;
