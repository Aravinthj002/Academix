import AddTrainer from "./AddTrainer";

const TrainerForm = () => {
  return (
    <section style={{display:"flex", alignItems:"center"}}>
      <article style={{flexBasis:"50%"
      }}>
        <img src="../../../public/trainer.avif" alt="" />
      </article>
      <article style={{flexBasis:"50%"}}>
        <AddTrainer />
      </article>
    </section>
  );
};

export default TrainerForm;
