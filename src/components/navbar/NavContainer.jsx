import Left from "./Left";
import Right from "./Right";
import Style from './NavContainer.module.css'

const NavContainer = () => {
  return (
    <section className={Style.NavContainer}>
      <article>
        <Left />
      </article>
      <article>
        <Right />
      </article>
    </section>
  );
};

export default NavContainer;
