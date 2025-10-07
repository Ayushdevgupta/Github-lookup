import { HashLoader } from "react-spinners"; // 1. Using a new loader from react-spinners
import Particles from "react-particles"; // 2. Using the new particles library
import { loadFull } from "tsparticles";
import { particles } from "../../Assets/particlesjs-config";
import "./Loader.css";

const ScatterBoxLoaderComponent = () => {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <>
      <Particles
        id="tsparticles"
        init={particlesInit}
        params={particles}
        className="particles"
      />
      <div className="loader-container">
        <HashLoader
          color={"#25bfb6"} // Sets the color
          loading={true}
          size={80} // Sets the size in pixels
          aria-label="Loading Spinner"
        />
      </div>
    </>
  );
};

export default ScatterBoxLoaderComponent;