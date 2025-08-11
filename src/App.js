import './App.css';
import Navigation from './components/Navigation';
import Header from './components/Header';
import Search from './components/Search';
import Boxes from './components/Boxes';

//Component denoted by capital (App) not app.
const App = () =>{
  return <div>
            <Navigation /> 
            <Header /> 
            <Search />
            <Boxes />
         </div>
}

export default App;
