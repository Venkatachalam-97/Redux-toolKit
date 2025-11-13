import logo from './logo.svg';
import './App.css';

import Mode from './Components/Mode.js';
import { useSelector } from 'react-redux';

function App() {

  let changeMode = useSelector((state)=>{return state.theme.modeName})
  return (
    <>
    <div className={changeMode}>
     <h1>hello</h1>
     
     <Mode/>
     </div>
    </>
  );
}

export default App;
