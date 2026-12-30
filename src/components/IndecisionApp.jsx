import React from "react";
import AddOption from "./AddOption";
import Header from "./Header";
import Action from "./Action";
import Options from "./Options";
import OptionModal from "./OptionModal";

export default class IndecisionApp extends React.Component {
  state = {
    options: [],
    selectedOption: undefined,
  };

  handleClearSelectedOption = () => {
    this.setState(() => ({
      selectedOption: undefined,
    }));
  };

  handleDeleteOptions = () => {
    this.setState(() => ({ options: [] }));
  };

  handleDeleteOption = (option) => {
    this.setState((prevState) => ({
      options: prevState.options.filter((currentOption) => currentOption !== option),
    }));
  };

  handlePick = () => {
    const { options, selectedOption } = this.state;
    if (options.length === 0) return;

    let candidates = options;
    if (options.length > 1 && selectedOption) {
      candidates = options.filter((opt) => opt !== selectedOption);
    }
    const randomNum = Math.floor(Math.random() * candidates.length);
    const val = candidates[randomNum];
    this.setState(() => ({
      selectedOption: val,
    }));
  };

  handleAddOption = (option) => {
    if (!option) {
      return "Enter an option to add.";
    } else if (this.state.options.indexOf(option) > -1) {
      return "This option already exists.";
    }
    this.setState((prevState) => ({
      options: prevState.options.concat([option]),
    }));
  };

  componentDidMount() {
    try {
      const json = localStorage.getItem("options");
      const options = JSON.parse(json);
      if (Array.isArray(options)) {
        this.setState(() => ({ options }));
      }
    } catch (error) {
      console.error(error);
    }
  }

  componentDidUpdate(prevProps, prevState) {
    if (prevState.options.length !== this.state.options.length) {
      localStorage.setItem("options", JSON.stringify(this.state.options));
    }
  }

  render() {
    return (
      <>
        <Header title="Indecision" />
        <main className="container">
          <header className="hero-header">
            <h1 className="hero-header__title">Your choices</h1>
            <p className="hero-header__subtitle">
              Add a few options and let chance decide.
            </p>
          </header>
          <section className="workspace" aria-label="Options">
            <AddOption handleAddOption={this.handleAddOption} />
            <Options
              options={this.state.options}
              handleDeleteOptions={this.handleDeleteOptions}
              handleDeleteOption={this.handleDeleteOption}
            />
            <div className="action-bar">
              <Action
                hasOptions={this.state.options.length > 0}
                handlePick={this.handlePick}
              />
            </div>
          </section>
        </main>
        <OptionModal
          handleClearSelectedOption={this.handleClearSelectedOption}
          handlePickAgain={this.handlePick}
          canPickAgain={this.state.options.length > 1}
          selectedOption={this.state.selectedOption}
        />
      </>
    );
  }
}
