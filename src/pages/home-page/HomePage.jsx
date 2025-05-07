import { motion } from "motion/react";
import "./HomePage.css";

function HomePage() {
  return (
    <>
      <h1 className="sr-only">Where Is's @</h1>
      <section className="page__section page__section--100vh page__section--padding-bottom logo grid grid--center">
        <div className="logo__container">
          <motion.img
            className="logo__animated logo__cross-1"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 1 }}
            src="./src/assets/cross.svg"
            alt=""
          />
          <motion.img
            className="logo__animated  logo__cross-2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 4, repeat: Infinity }}
            src="./src/assets/cross.svg"
            alt=""
          />
          <motion.img
            className="logo__animated logo__wave"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity }}
            src="./src/assets/wave.svg"
            alt=""
          />
          <motion.img
            className="logo__animated logo__triangle"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 0 }}
            src="./src/assets/triangle.svg"
            alt=""
          />

          <motion.img
            className="logo__animated logo__circle"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 0.5 }}
            src="./src/assets/circle.svg"
            alt=""
          />

          <motion.img
            className="logo__animated logo__dot-1"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 4 }}
            src="./src/assets/dot.svg"
            alt=""
          />
          <motion.img
            className="logo__animated logo__dot-2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 5 }}
            src="./src/assets/dot.svg"
            alt=""
          />
          <motion.img
            className="logo__animated logo__cross-3"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity }}
            src="./src/assets/cross.svg"
            alt=""
          />

          <img src="./src/assets/where-its-at-logo.svg" alt="Where Is's at" />
        </div>
      </section>
    </>
  );
}

export default HomePage;
