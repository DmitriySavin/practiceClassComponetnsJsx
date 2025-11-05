import { Box } from "../Box/Box";
import { Sticker } from "./Stickers";
import { Component } from "react";

class StickerList extends Component {



  state = {
      selectedSticker: null,
    
  };

  render() {
    const {stickers} = this.props
    return (
      <Box as="ul" display="flex" p={2} gridGap={4}>
        {stickers.map((sticker, index) => (
          <li key={index}>
            <Sticker sticker={sticker} />
          </li>
        ))}
      </Box>
    );
  }
}

export default StickerList