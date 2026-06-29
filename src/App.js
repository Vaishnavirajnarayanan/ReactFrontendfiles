import logo from './logo.svg';
import './App.css';
import App1 from './App1';
import image3 from './image3.jpeg'; 
function App() {
  return (
    <div>
    <h1>vaishnavi</h1>
    <h1>heloooo</h1>
    <App1/>
    <img src={image3} alt="image" width={400}/>
    <video src='https://www.pexels.com/download/video/34191039/' controls width={500} height={500}/>
    </div>
  );
}

// function App() {
//   return (
//     <div>
//       <Greeting name="Vaishnavi" age={19} />
//       <Greeting name="Harini" age={50} />
//     </div>
//   );
// }

export default App;
