import { currency, deliveryCharge } from "../config/stripe.js";
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import productModel from "../models/productModel.js";
import Stripe from "stripe";

//geteway initialize
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

//Placing orders using COD Method
const placeOrder = async (req, res) => {
  try {
    const userId = req.user; // from auth middleware

    const { items, address } = req.body;

    let amount = 0;

    for (const item of items) {
      const product = await productModel.findById(item._id);

      if (!product) {
        return res.json({ success: false, message: "Product not found" });
      }

      amount += product.price * item.quantity;
    }

    amount += deliveryCharge;

    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "COD",
      payment: false,
      date: Date.now(),
    };
    const newOrder = new orderModel(orderData);
    await newOrder.save();

    await userModel.findByIdAndUpdate(userId, { cartData: {} });

    res.json({ success: true, message: "Order Placed" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// PLACE ORDER USING STRIPE
const placeOrderStripe = async (req, res) => {
  try {
    const userId = req.user;
    const { items, address } = req.body;

    const { origin } = req.headers;

    let amount = 0;
    const line_items = [];

    // Build line items
    for (const item of items) {
      const product = await productModel.findById(item._id);

      if (!product) {
        return res.json({
          success: false,
          message: `Product not found`,
        });
      }

      const itemTotal = product.price * item.quantity;
      amount += itemTotal;

      line_items.push({
        price_data: {
          currency: currency,
          product_data: {
            name: product.name,
          },
          unit_amount: Math.round(product.price * 100),
        },
        quantity: item.quantity,
      });
    }

    // Add delivery charge
    amount += deliveryCharge;

    line_items.push({
      price_data: {
        currency: currency,
        product_data: {
          name: "Delivery Charge",
        },
        unit_amount: deliveryCharge * 100,
      },
      quantity: 1,
    });

    // Create order in database
    const orderData = {
      userId,
      items,
      address,
      amount,
      paymentMethod: "Stripe",
      payment: false,
      date: Date.now(),
    };

    const newOrder = new orderModel(orderData);
    await newOrder.save();

    // Create Stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],

      mode: "payment",

      line_items,

      success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,

      cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,

      metadata: {
        orderId: newOrder._id.toString(),
        userId: userId.toString(),
      },
    });

    res.json({
      success: true,
      session_url: session.url,
    });
  } catch (error) {
    console.log("Stripe Order Error:", error);

    res.json({
      success: false,
      message: error.message,
    });
  }
};

//Verify Stripe
const verifyStripe = async (req, res) => {
  const userId = req.user;
  const { orderId, success } = req.body;

  try {
    if (success === "true") {
      await orderModel.findByIdAndDelete(orderId, { payment: true });
      await userModel.findByIdAndUpdate(userId, { cartData: {} });
      res.json({ success: true });
    } else {
      await orderModel.findByIdAndDelete(orderId);
      res.json({ success: false });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

//Placing orders using Rozorpay Method
const placeOrderRazorpay = async (req, res) => {};

//All Orders data for Admin Panel
const allOrders = async (req, res) => {
  try {
    const orders = await orderModel.find({});
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// User Order for Forntend
const userOrders = async (req, res) => {
  try {
    const userId = req.user; // from auth middleware

    const orders = await orderModel.find({ userId });
    res.json({ success: true, orders });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

// Update order statusfrom Admin panel
const updateStatus = async (req, res) => {
  try {
    const { orderId, status } = req.body;

    await orderModel.findByIdAndUpdate(orderId, { status });
    res.json({ success: true, message: "Status Updated" });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  placeOrder,
  verifyStripe,
  placeOrderRazorpay,
  placeOrderStripe,
  allOrders,
  updateStatus,
  userOrders,
};
