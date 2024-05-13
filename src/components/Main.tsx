import classes from "./Main.module.css";

const Main = () => {
  return (
    <div>
      <main className={classes.main}>
        <section>
          <div className={classes.sectionA}>
            <div className={classes.imagem}>
              IMAGEM
              <img src="./Logo.jpg" alt="" />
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
        <section className={classes.sectionB}>section 2 espaco</section>
        <section className={classes.sectionC}>section 3</section>
      </main>
    </div>
  );
};

export default Main;
