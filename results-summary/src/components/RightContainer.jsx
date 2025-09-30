import "./RightContainer.css";
export function RightContainer({ info }) {
  const averageScore =
    info.length > 0
      ? info.reduce((sum, item) => sum + item.score, 0) / info.length
      : 0;

  return (
    <>
      <div className="right-container">
        <h2>Your Result</h2>
        <div className="show-average">
          <h1>{averageScore.toFixed(2)}</h1>
          <span>of 100</span>
        </div>
        <h2>Great</h2>
        <p>
          You scored higher than 65% of the people who have taken these tests
        </p>
      </div>
    </>
  );
}
