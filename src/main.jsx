import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './App.css';
import { AppProvider } from './context/AppContext.jsx'
import { useContext } from 'react'
import { AppContext } from './context/AppContext.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

function Root() {
  const { theme } = useContext(AppContext);

  return (
    <div className={theme === "dark" ? "dark-mode" : ""}>
      <App />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <AppProvider>
    <Root />
  </AppProvider>
);
// ReactDOM.createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
// )
