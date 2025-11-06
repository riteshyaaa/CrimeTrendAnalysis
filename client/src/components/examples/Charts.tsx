import Charts from "../Charts";

export default function ChartsExample() {
  const trendData = [
    { date: "Oct 15", count: 12 },
    { date: "Oct 16", count: 19 },
    { date: "Oct 17", count: 15 },
    { date: "Oct 18", count: 22 },
    { date: "Oct 19", count: 18 },
    { date: "Oct 20", count: 25 },
    { date: "Oct 21", count: 20 },
  ];

  const typeData = [
    { type: "Theft", count: 450 },
    { type: "Assault", count: 280 },
    { type: "Burglary", count: 195 },
    { type: "Vandalism", count: 165 },
    { type: "Other", count: 144 },
  ];

  return <Charts trendData={trendData} typeData={typeData} />;
}
