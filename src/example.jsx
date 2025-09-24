function FirstProject() {
  
  return (
    <div>
      <main className="main-container">
        <form action="" className="signup-form" typeof="submit">
          <header>
            <h1>sign up</h1>
          </header>
          <div className="form-grp">
            <label htmlFor="username">userName</label>
            <input type="text" name="" id="username" placeholder="Your name" required/>
          </div>
          <div className="form-grp">
            <label htmlFor="userEmail">Email</label>
            <input type="text" name="" id="userEmail" placeholder="Your name" required/>
          </div>
          <div className="form-grp">
            <label htmlFor="userPass">Password</label>
            <input type="text" name="" id="userPass" placeholder="Your name" required/>
          </div>
          <div className="btn-grp">
            <button type="submit">create account</button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default FirstProject;
