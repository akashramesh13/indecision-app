import React from "react";
import { FiX } from "react-icons/fi";

const Option = ({ optionText, count, handleDeleteOption }) => (
  <li className="option">
    <div className="option__main">
      <span className="option__index" aria-hidden="true">
        {String(count).padStart(2, "0")}
      </span>
      <p className="option__text">{optionText}</p>
    </div>
    <button
      type="button"
      className="button--link button--icon"
      onClick={() => handleDeleteOption(optionText)}
      aria-label={`Remove ${optionText}`}
      title="Remove option"
    >
      <FiX aria-hidden="true" />
    </button>
  </li>
);

export default Option;
