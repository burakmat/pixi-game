// import { autorun, trace } from "mobx";
import { BrowserRouter as Router } from "react-router-dom";
import "./i18n/i18n.js";
import AppRoutes from "./routes/Router";

function App() {
  // autorun(() => {
  //   trace();
  // });

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

export default App;
