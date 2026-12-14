import { BrowserRouter, Routes, Route} from "react-router-dom";

import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";

import "./App.css";
import "./index.css";

function App(){

  return(

    <BrowserRouter>
   


    <Navbar />

<Routes>

<Route path ="/" element= {<Home />}></Route>
<Route path ="About" element= {<About />}></Route>
<Route path ="Contact" element= {<Contact />}></Route>



</Routes>


    <Footer />

    </BrowserRouter>

  )


}

export default App;