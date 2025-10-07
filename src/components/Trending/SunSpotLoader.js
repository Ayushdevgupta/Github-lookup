import { ClipLoader } from "react-spinners";

const SunspotLoaderComponent = () => {
  return (
    <ClipLoader
      color={"#728AF4"} // Sets the color of the spinner
      loading={true}     // Ensures the spinner is visible
      size={100}         // Sets the size in pixels
      aria-label="Loading Spinner"
    />
  );
};

export default SunspotLoaderComponent;