import logo from './logo.svg';
import './App.css';
import ComponentA from './Components/ComponentA';
import { UserProvider } from './Components/Context';
import ComponentB from './Components/ComponentB';
 

function App() {
  return (
    <div className="App">
      <UserProvider value="chethan">
        <ComponentB/>
      </UserProvider>
    </div>
  );
}

export default App;
