import { Component } from "react";

export class Sticker extends Component {
  state = {
    isOpen: false,
  };

  render() {
    const {
      sticker: { img, label },
    } = this.props;

    return (
      <div
        onClick={() => {
          this.setState((prevState) => ({
            isOpen: !prevState.isOpen,
          }));
        }}
      >
        <img src={img} alt={label} />
        {this.state.isOpen && <p>{this.props.sticker.label}</p>}
      </div>
    );
  }
}

// export const Sticker = ({ sticker }) => {
//   return (

//   );
// };
