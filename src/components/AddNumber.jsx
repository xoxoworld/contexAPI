import { useState } from "react";
import { useNumber } from "../contexts/useNumber";

function AddNumber() {
  const [size, setSize] = useState(1);
  const { addNumber } = useNumber();

  return (
    <div>
      <h3>Add Number</h3>
      <button
        type="button"
        onClick={() => {
          addNumber(size);
        }}
      >
        +
      </button>
      <input
        type="text"
        value={size}
        onChange={e => {
          setSize(Number(e.target.value));
        }}
      />
    </div>
  );
}
export default AddNumber;
