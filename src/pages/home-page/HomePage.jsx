import { motion } from "motion/react";
import "./HomePage.css";

function HomePage() {
  return (
    <section className="page__section grid-center">
      <div className="logo__container">
        <motion.img
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ease: "easeInOut", duration: 2, repeat: Infinity }}
          src="./src/assets/cross.svg"
        />
        <motion.img className="logo__human" src="./src/assets/logo-human.svg" />
      </div>
    </section>
  );
}

export default HomePage;
