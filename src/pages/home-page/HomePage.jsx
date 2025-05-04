import { motion } from "motion/react";
import "./HomePage.css";

function HomePage() {
  return (
    <section className="page__section page__section--100vh logo grid grid--center">
      <div className="logo__container">
        <motion.img
          className="logo__animated logo__cross-1"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 1 }}
          src="./src/assets/cross.svg"
        />
        <motion.img
          className="logo__animated  logo__cross-2"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ease: "easeInOut", duration: 2, repeat: Infinity }}
          src="./src/assets/cross.svg"
        />
        <motion.img
          className="logo__animated logo__wave"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ease: "easeInOut", duration: 2, repeat: Infinity }}
          src="./src/assets/wave.svg"
        />
        <motion.img
          className="logo__animated logo__triangle"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 2 }}
          src="./src/assets/triangle.svg"
        />

        <motion.img
          className="logo__animated logo__circle"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 3 }}
          src="./src/assets/circle.svg"
        />

        <motion.img
          className="logo__animated logo__dot-1"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 4 }}
          src="./src/assets/dot.svg"
        />
        <motion.img
          className="logo__animated logo__dot-2"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 5 }}
          src="./src/assets/dot.svg"
        />
        <motion.img
          className="logo__animated logo__cross-3"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ ease: "easeInOut", duration: 2, repeat: Infinity }}
          src="./src/assets/cross.svg"
        />

        <img src="./src/assets/where-its-at-logo.svg" alt="Where Is's at" />
      </div>
    </section>
  );
}

export default HomePage;
