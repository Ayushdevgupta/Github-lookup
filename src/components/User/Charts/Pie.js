import { CanvasJSChart } from "canvasjs-react-charts";

const Pie = ({ pieData }) => {
  const options = {
    animationEnabled: true,
    exportEnabled: true,
    theme: "dark1",
    backgroundColor: "#1E2742",
    title: {
      text: "Top Languages",
      fontColor: "#a2a2a3",
    },
    data: [
      {
        type: "pie",
        dataPoints: pieData,
      },
    ],
  };

  return <CanvasJSChart options={options} />;
};

export default Pie;