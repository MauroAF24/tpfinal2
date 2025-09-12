
import './App.css'
import {Header} from './components/Header/Header'
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Main_Seccion1 } from './components/Main_Seccion1/Main_Seccion1';
import { Main_Seccion2 } from './components/Main_Seccion2/Main_Seccion2';
import { Main_Seccion3 } from './components/Main_Seccion3/Main_Seccion3';
import { Main_Seccion4 } from './components/Main_Seccion4/Main_Seccion4';
import { Main_Seccion5 } from './components/Main_Seccion5/Main_Seccion5';
import { Main_Seccion6 } from './components/Main_Seccion6/Main_Seccion6';
import { Main_Seccion7 } from './components/Main_Seccion7/Main_Seccion7';
import { Footer } from './components/Footer/Footer';



function App() {

  return (
    <>
      <Header text="Learn  about  us  through  this  video"/>
      <Main_Seccion1/>
      <Main_Seccion2/>
      <Main_Seccion3/>
      <Main_Seccion4/>
      <Main_Seccion5/>
      <Main_Seccion6/>
      <Main_Seccion7/>
      <Footer/>
    </>
  )
}

export default App


