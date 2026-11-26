import Hero from "./Hero";
import About from "./About";
function Layout(props) {
  console.log(props);
  return <div className=" flex flex-col  h-[50vh] bg-gray-400">Layout
  <Hero data={props.data}/> 
  <About data={props.data}/>
  </div>;
}

export default Layout;
