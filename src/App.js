
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
       <h1 className='col-12' >Book List Management App </h1>
       <div id='search'><input type='search' placeholder='search'/></div>
       <div id='books'>
        <input id='book' className='col-5' type='text'/>
        <button className='col-2'>Add</button><button className='col-2' >edit</button><button className='col-2' >delete</button>
       </div>
       
      </header>
    </div>
  );
}

export default App;
