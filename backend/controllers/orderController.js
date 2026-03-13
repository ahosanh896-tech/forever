//Placing orders using COD Method
const placeOrder = async (req, res) => {};

//Placing orders using Stripe Method
const placeOrderStripe = async (req, res) => {};

//Placing orders using Rozorpay Method
const placeOrderRazorpay = async (req, res) => {};

//All Orders data for Admin Panel
const allOrders = async (req, res) => {};

// User Order for Forntend
const userOrders = async (req, res) => {};

// Update order statusfrom Admin panel
const updateStatus = async (req, res) => {};

export {
  placeOrder,
  placeOrderRazorpay,
  placeOrderStripe,
  allOrders,
  updateStatus,
  userOrders,
};
