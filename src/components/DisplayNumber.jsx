import { useNumber } from "../contexts/useNumber";

function DisplayNumber() {
  const { number } = useNumber();

  return (
    <div>
      <h3>DisplayNumber</h3>
      <input type="text" value={number} readOnly></input>
    </div>
  );
}
export default DisplayNumber;
