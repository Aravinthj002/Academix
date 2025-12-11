import CreateCourseForm from "./CreateCourseForm";

const CreateCourse = () => {
  return (
    <section style={{ display: "flex", alignItems: "center" }}>
      <article style={{ flexBasis: "50%" }}>
        <img src="../../../public/course.avif" alt="" height="100%" />
      </article>
      <article style={{ flexBasis: "50%" }}>
        <CreateCourseForm />
      </article>
    </section>
  );
};

export default CreateCourse;
