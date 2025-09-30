import "./RowInfo.css";

export function RowInfo({ category, score, icon }) {
  return (
    <>
      <div className="row">
        <div>
          <img src={icon} />
          <span>{category}</span>
        </div>

        <span>{score} / 100</span>
      </div>
    </>
  );
}
