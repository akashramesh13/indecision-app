import React from "react";
import Option from "./Option";

const Options = ({ options, handleDeleteOptions, handleDeleteOption }) => {
  const count = options.length;
  const countLabel = `${count} ${count === 1 ? "option" : "options"}`;

  return (
    <div className="widget">
      <div className="widget-header">
        <h2 className="widget-header__title">{countLabel}</h2>
        {count > 0 && (
          <button
            type="button"
            className="button--link button--danger-link"
            onClick={handleDeleteOptions}
          >
            Clear all
          </button>
        )}
      </div>

      {count === 0 ? (
        <div className="widget__empty">
          <p className="widget__empty-title">No options yet</p>
          <p className="widget__empty-hint">Add a few choices above to get started.</p>
        </div>
      ) : (
        <ul className="widget__list">
          {options.map((option, index) => (
            <Option
              key={option}
              optionText={option}
              count={index + 1}
              handleDeleteOption={handleDeleteOption}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Options;
