import Header from "./header";
import FirstProject from "./example";
// componenet ke liy first letter capital hota h mhi to function ho jyga kaam nhi krega

function Project() {
  return (
    <div>
      {/* <Header/> */}
      {/* <h1>hello developers</h1> */}
      {/* <Fruit/> */}
      {/* <Color/> */}
       <FirstProject/>


    </div>
  );
}

//!one more component 
function Fruit(){
  return(
    <h1>Apple</h1>
  )
}

//!adding one more components
function Color(){
  return(
    <h1>Red</h1>
  )
}


export default Project;
