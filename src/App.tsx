import './App.css';
import Login from './components/Login/Login';
// function App() {
//   const [online, setOnline] = useState(true);
//   window.ononline = () => {
//     setOnline(true);
//   }
//   window.onoffline = () => {
//     setOnline(false);
//   }
//   const [theme, setTheme] = useState({background: 'black', color: 'white'});
//   const toggleTheme = () => {
//     setTheme((prevTheme) => {
//       return {
//         background: prevTheme.background == 'black'? 'white' : 'black',
//         color: prevTheme.color == 'black'? 'white' : 'black'
//       }
//     })
//   }
//   return (
//     <ThemeContext value={theme}>
//       <OnlineContext value={online}>
//       <div style={{backgroundColor: theme.background, color: theme.color}}>
//         <Clock />
//         <button onClick={toggleTheme}>toggle theme</button>
//       </div>
//       <OnlineStatus />
//       </OnlineContext>
//     </ThemeContext>
//   )
// }

function App() {
  return (<Login></Login>)
}

export default App
