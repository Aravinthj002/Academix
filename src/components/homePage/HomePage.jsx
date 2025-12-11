import { NavLink } from "react-router-dom";

const HomePage = () => {
  return (
    <div
      style={{
        position: "relative",
        height: "89vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: "20px",
      }}
    >
      <img
        src="../../../public/1724806244295.png"
        alt=""
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -1,
        }}
      />
      <div style={{ textAlign: "left", color: "white" }}>
        <p
          style={{
            fontSize: "1.8rem",
            fontWeight: "bold",
            marginBottom: "10px",
          }}
        >
          Come and Upgrade Your Skill Here
        </p>
        <p style={{ fontSize: "1.4rem", marginBottom: "20px" }}> {/* Added margin */}
          We are Here To Place You
        </p>
        <NavLink  // Use NavLink directly
          to="/register"
          style={{ // Style the NavLink like a button
            backgroundColor: "#007bff", // Example color
            color: "white",
            padding: "10px 20px",
            borderRadius: "5px",
            textDecoration: "none", // Remove underline
            fontWeight: "bold",
            display: "inline-block", // Important for correct button behavior
            border: "none",
            cursor: "pointer",
          }}
        >
          Click Here To Register
        </NavLink>
      </div>
    </div>
  );
};

export default HomePage;