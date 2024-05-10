const Main = () => {
  return (
    <div>
      <main>
        <section>
          <img src="./Logo.jpg" alt="" />
          <div>
            <p>NEED A RIDE?</p>
            <h1>Book with myRIDE now!</h1>
          </div>
          <div>
            <p>Find a ride now</p>
            <form action="">
              <label htmlFor="">Your Pickup</label>
              <input type="text" placeholder="Current Location" />
              <label htmlFor="">Your Destination</label>
              <input type="text" />
              <button type="submit">FIND A DRIVER</button>
            </form>
          </div>
        </section>
        <section>section 2</section>
        <section>section 3</section>
      </main>
    </div>
  );
};

export default Main;
