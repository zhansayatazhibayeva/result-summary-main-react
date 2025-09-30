import { RowInfo } from "./RowInfo";
import "./LeftContainer.css";

export function LeftContainer({ info }) {
  return (
    <>
      <div className="left-container">
        <h1>Summary</h1>
        {info.map((rowInfo) => (
          <RowInfo
            className="row-info"
            key={rowInfo.category}
            category={rowInfo.category}
            score={rowInfo.score}
            icon={rowInfo.icon}
          />
        ))}
        <button>Continue</button>
      </div>
    </>
  );
}
