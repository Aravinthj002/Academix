import { Outlet } from "react-router-dom";
import NavContainer from "./components/navbar/NavContainer";
const App = () => {
  return (
    <section className="main_Container">
      <article>
        <NavContainer />
      </article>
      <article>
        <Outlet />
      </article>
    </section>
  );
};
export default App;
