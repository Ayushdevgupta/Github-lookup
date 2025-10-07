import { CanvasJSChart } from "canvasjs-react-charts";

const Area = ({ data }) => {
  const options = {
    animationEnabled: true,
    exportEnabled: true,
    colorSet: ["orange", "red"],
    backgroundColor: "#1E2742",
    theme: "dark1",
    title: {
      text: "Weekly contributions",
      fontColor: "#a2a2a3",
    },
    axisY: {
      title: "Commits",
      gridThickness: 0,
      lineColor: "#a2a2a3",
      labelFontColor: "#a2a2a3",
      titleFontColor: "#a2a2a3",
      interval: 10,
      maximum: 100, // Changed from string "100" to number 100
      tickColor: "white",
    },
    axisX: {
      title: "Week",
      prefix: "W",
      interval: 6,
      lineColor: "#a2a2a3",
      labelFontColor: "#a2a2a3",
      titleFontColor: "#a2a2a3",
      tickColor: "#fff",
    },
    data: [
      {
        type: "spline",
        lineColor: "#728af4",
        markerColor: "#728af4",
        markerSize: 0,
        color: "rgb(39,30,61)",
        toolTipContent: "Week {x}: {y}%",
        dataPoints: data, // Use the destructured 'data' prop
      },
    ],
  };

  return (
    <CanvasJSChart
      style={{ width: "90%", padding: "10%", overflowY: "hidden" }}
      options={options}
    />
  );
};

export default Area;
