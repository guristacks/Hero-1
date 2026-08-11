const Hero = () => {
  return (
    <>
      <header>
        <div className="container">
          <div className="headerContent flex ac sb">
            <p>Vito 2.0</p>
            <nav>
              <ul className="flex ac sb">
                <li>
                  <a href="#">Home</a>
                </li>
                <li>
                  <a href="#">About</a>
                </li>
                <li>
                  <a href="#">Work</a>
                </li>
                <li>
                  <a href="#">Services</a>
                </li>
              </ul>
            </nav>
            <button>Code by guri</button>
          </div>
        </div>
      </header>
      <section className="hero">
        <div className="container">
            <div className="heroContent flex fClmn ac jc">
                <h1>Agents that handle the invoices,<br />reconciliation, and vendor onboarding <br />your ops team does by hand</h1>
                <button>
                    Get started ➤
                </button>
            </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
