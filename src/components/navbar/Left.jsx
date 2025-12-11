import { useNavigate } from "react-router-dom";

const Left = () => {
  let navigate = useNavigate()

  let home = () =>{
    navigate('/')
  }
  return (
    <article
      style={{
        display: "flex",
        alignContent: "center",
        justifyContent: "center",
      }}
    >
      <button
        style={{
          backgroundColor: "transparent",
          outline: "none",
          border: "none",
        }}
        onClick={home}
      >
        <img
          src="../../../public/0011.png"
          alt=""
          style={{
            position: "relative",
            top: 0,
            left: 10,
          }}
          width="150px"
          height="80"
        />
      </button>
    </article>
  );
};

export default Left;
