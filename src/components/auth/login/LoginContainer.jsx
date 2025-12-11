import Login from "./Login";
import Style from './LoginContainer.module.css'

const LoginContainer = () => {
  return (
    <section className={Style.loginContainer}>
      <article>
        <img src="https://img.freepik.com/free-vector/mobile-login-concept-illustration_114360-83.jpg?ga=GA1.1.406984893.1740417679&semt=ais_hybrid" alt="" />
      </article>
      <article>
        <Login />
      </article>
    </section>
  );
};

export default LoginContainer;
