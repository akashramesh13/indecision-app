import React from "react";
import { FiShuffle } from "react-icons/fi";

const Action = ({ hasOptions, handlePick }) => (
  <button
    type="button"
    className="big-button"
    disabled={!hasOptions}
    onClick={handlePick}
  >
    <FiShuffle aria-hidden="true" />
    <span>What should I do?</span>
  </button>
);

export default Action;
