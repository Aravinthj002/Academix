import Register from "./Register";
import Style from './RegisterContainer.module.css'

const RegisterContainer = () => {
  return (
    <section className={Style.registerContainer}>
      <article>
        <img
          src="https://img.freepik.com/free-vector/placeholder-concept-illustration_114360-4983.jpg?t=st=1740419013~exp=1740422613~hmac=0d808148092726ab23060855248fa69fbfca113dc3538cc990de54ff4284987a&w=900"
          alt=""
        />
      </article>
      <article>
        <Register />
      </article>
    </section>
  );
};

export default RegisterContainer;
