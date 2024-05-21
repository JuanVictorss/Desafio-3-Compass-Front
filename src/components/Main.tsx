import { Link } from "react-router-dom";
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

                  <input type="text" placeholder="Your Destination" />
                  <button type="submit">FIND A DRIVER</button>
                </form>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className={classes.sectionB}>
            <div className={classes.titulo}>
              <h1>Why should you ride with us?</h1>
              <h2>Best in class rides</h2>
            </div>
            <div className={classes.carros}>
              <li>
                <ul>
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+2/card+image.svg"
                    alt=""
                  />
                  <div className={classes.texto}>
                    <h3>Basic</h3>
                    <p>
                      The best balance of price and comfort. You will not go
                      wrong with our basic rides.
                    </p>
                  </div>
                  {/* Substituído o link por um Link */}
                  <div className={classes.link}>
                    <Link to="/erro">LEARN MORE</Link>
                  </div>
                </ul>
                <ul>
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+2/card+image+(1).svg"
                    alt=""
                  />
                  <div className={classes.texto}>
                    <h3>Comfort</h3>
                    <p>
                      If comfort is your priority, this is the ride for you.
                      It’s spacious and packed with features.
                    </p>
                  </div>
                  {/* Substituído o link por um Link */}
                  <div className={classes.link}>
                    <Link to="/erro">LEARN MORE</Link>
                  </div>
                </ul>
                <ul>
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+2/card+image+(2).svg"
                    alt=""
                  />
                  <div className={classes.texto}>
                    <h3>Business</h3>
                    <p>
                      Do you want to travel around the city in style? Make sure
                      to select or business class rides.
                    </p>
                  </div>
                  {/* Substituído o link por um Link */}
                  <div className={classes.link}>
                    <Link to="/erro">LEARN MORE</Link>
                  </div>
                </ul>
                <ul>
                  <img
                    src="https://pitobucket.s3.us-east-2.amazonaws.com/Section+2/card+image+(3).svg"
                    alt=""
                  />
                  <div className={classes.texto}>
                    <h3>Deluxe</h3>
                    <p>
                      The best ride for luxury and comfort. No compromises here.
                      You’ll surely get what you pay for.
                    </p>
                  </div>
                  {/* Substituído o link por um Link */}
                  <div className={classes.link}>
                    <Link to="/erro">LEARN MORE</Link>
                  </div>
                </ul>
              </li>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Main;
