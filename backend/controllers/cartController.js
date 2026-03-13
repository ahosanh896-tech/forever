import userModel from "../models/userModel.js";

//add product to user cart

const addToCart = async (req, res) => {
  try {
    const userId = req.user; // from auth middleware
    const { itemId, size } = req.body; // from client request

    const userData = await userModel.findById(userId);

    //userData from userModel.js
    const cartData = userData.cartData;

    // if item exist
    if (cartData[itemId]) {
      // if same item and size exist
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      // if item does not exist
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }

    await userModel.findByIdAndUpdate(userId, { cartData });

    res.json({ success: true, message: "Added To Cart" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//update user cart
const updateCart = async (req, res) => {
  try {
    const userId = req.user; // from auth middleware
    const { itemId, size, quantity } = req.body;

    const userData = await userModel.findById(userId);

    //userData from userModel.js
    let cartData = userData.cartData;

    cartData[itemId][size] = quantity;

    await userModel.findByIdAndUpdate(userId, { cartData });
    res.json({ success: true, message: "Cart Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//get user cart data
const getUserCart = async (req, res) => {
  try {
    const userId = req.user;

    const userData = await userModel.findById(userId);
    const cartData = userData.cartData;

    res.json({ success: true, cartData });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addToCart, updateCart, getUserCart };
