import { CanvasJSChart } from "canvasjs-react-charts";

const Column = ({ starData }) => {
  const options = {
    animationEnabled: true,
    exportEnabled: true,
    backgroundColor: "#1E2742",
    theme: "dark1",
    title: {
      text: "Most Starred Repos",
      fontColor: "#a2a2a3",
    },
    axisX: {
      lineColor: "#a2a2a3",
      labelFontColor: "#a2a2a3",
      titleFontColor: "#a2a2a3",
    },
    axisY: {
      lineColor: "#a2a2a3",
      labelFontColor: "#a2a2a3",
      titleFontColor: "#a2a2a3",
    },
    data: [
      {
        type: "column",
        // The colorSet prop should be on the options root, not inside data
        dataPoints: starData,
      },
    ],
    // Correct placement for colorSet
    colorSet: ["#bb86fc", "#ee7a8b", "#f9c270", "#64cce8"], 
  };

  return <CanvasJSChart options={options} />;
};

export default Column;