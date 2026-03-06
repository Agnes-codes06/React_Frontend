import logo from './logo.svg';
import './App.css';
import FirstComponent from './components/FirstComponent';
import TaskComponent from './components/TaskComponent';
import SecondComponent from './components/SecondComponent';
import ThirdComponent from './components/ThirdComponent';
import FourthComponent from './components/FourthComponent';
import FifthComponent from './components/FifthComponent';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';


function App() {
  return (
    <Router>

    <div className="App">
      <header className="App-header">

        <h1>Welcome to react</h1>


    
      </header>

      <nav>

        <Link to="/" className='navlink'>First Component</Link>/
        <Link to="/second"className='navlink'>Second Component</Link>/
        <Link to="third" className='navlink'>Third Component</Link>/
        <Link to="fourth" className='navlink'>Fourth Component</Link>/
        <Link to="fifth" className='navlink'>Fifth Component</Link>/
        <Link to="task" className='navlink'>Task Component</Link>/


      </nav>

      <Routes>

      {/* <FirstComponent />
      <TaskComponent />
      <SecondComponent />
      <ThirdComponent />
      <FourthComponent />
      <FifthComponent /> */}



      <Route path='/' element={<FirstComponent/>}/>
      <Route path='/second' element={<SecondComponent/>}/>
      <Route path='/third' element={<ThirdComponent/>}/>
      <Route path='/fourth' element={<FourthComponent/>}/>
      <Route path='/fifth' element={<FifthComponent/>}/>
      <Route path='/task' element={<TaskComponent/>}/>

      </Routes>


    </div>

    </Router>

  );
}

export default App;
