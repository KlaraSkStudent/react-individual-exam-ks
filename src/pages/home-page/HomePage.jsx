import { motion } from "motion/react";
import "./HomePage.css";
import imgCross from "../../assets/cross.svg";
import imgWave from "../../assets/wave.svg";
import imgTriangle from "../../assets/triangle.svg";
import imgCircle from "../../assets/circle.svg";
import imgDot from "../../assets/dot.svg";
import imgLogo from "../../assets/where-its-at-logo.svg";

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
            src={imgCross}
            alt=""
          />
          <motion.img
            className="logo__animated  logo__cross-2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 4, repeat: Infinity }}
            src={imgCross}
            alt=""
          />
          <motion.img
            className="logo__animated logo__wave"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity }}
            src={imgWave}
            alt=""
          />
          <motion.img
            className="logo__animated logo__triangle"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 0 }}
            src={imgTriangle}
            alt=""
          />

          <motion.img
            className="logo__animated logo__circle"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 0.5 }}
            src={imgCircle}
            alt=""
          />

          <motion.img
            className="logo__animated logo__dot-1"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 4 }}
            src={imgDot}
            alt=""
          />
          <motion.img
            className="logo__animated logo__dot-2"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity, delay: 5 }}
            src={imgDot}
            alt=""
          />
          <motion.img
            className="logo__animated logo__cross-3"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ease: "easeInOut", duration: 2, repeat: Infinity }}
            src={imgCross}
            alt=""
          />

          <img src={imgLogo} alt="Where Is's at" />
        </div>
      </section>
    </>
  );
}

export default HomePage;
