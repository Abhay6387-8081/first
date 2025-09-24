function Header() {
  const handleClick = () => {
    alert("button click");
  };

  return (
    <div>
      <h1>Welcome to my react-project</h1>
      <div className="container">
        <h2>Student details</h2>
        <table border="1" className="table table-striped">
          {/* //!thead and tbody are not import for obtaining table as it is for better understanding about tables
          // <th> means table header cell use for tittle or heading
          //<td> means table data for actual data
           */}
          {/* <thead> <thead>//head not imp */}
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Course</th>
              <th>ID no:</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th>1</th>
              <td>Abhay</td>
              <td>B.tech</td>
              <td>1111</td>
            </tr>
            <tr>
              <th>2</th>
              <td>payal</td>
              <td>b.com</td>
              <td>14323</td>
            </tr>
            <tr>
              <th>3</th>
              <td>Vaibhav</td>
              <td>B.tech</td>
              <td>12345</td>
            </tr>
            <tr>
              <th>4</th>
              <td>shyam</td>
              <td>B.com</td>
              <td>1567</td>
            </tr>
          </tbody>
        </table>
        <div className="container mt-5">
          <h1 className="text-center text-primary">hello bootstrap in react</h1>

          <button className="btn btn-success" onClick={handleClick}>
            click me
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header;
