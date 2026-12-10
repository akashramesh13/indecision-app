import React from "react";
import { FiAlertCircle } from "react-icons/fi";

export default class AddOption extends React.Component {
  state = {
    error: undefined,
  };

  handleAddOption = (e) => {
    e.preventDefault();
    const input = e.target.elements.option;
    const option = input.value.trim();
    const error = this.props.handleAddOption(option);
    this.setState(() => ({ error }));
    if (!error) {
      input.value = "";
    }
  };

  handleInputChange = () => {
    if (this.state.error) {
      this.setState(() => ({ error: undefined }));
    }
  };

  render() {
    const { error } = this.state;

    return (
      <div>
        <form onSubmit={this.handleAddOption} className={`add-option${error ? " is-invalid" : ""}`} noValidate>
          <label htmlFor="option-input" className="visually-hidden">
            Add an option
          </label>
          <input
            id="option-input"
            className="add-option__input"
            type="text"
            name="option"
            placeholder="Add an option…"
            autoComplete="off"
            autoFocus
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? "add-option-error" : undefined}
            onChange={this.handleInputChange}
          />
          <button type="submit" className="button add-option__submit">
            Add
          </button>
        </form>
        {error && (
          <p id="add-option-error" className="add-option-error" role="alert" aria-live="polite">
            <FiAlertCircle aria-hidden="true" />
            <span>{error}</span>
          </p>
        )}
      </div>
    );
  }
}
