
import React, { useContext } from "react";
import { CartStore } from "../contextApi/CartContext";
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft } from "lucide-react";

const CartPage = () => {
  const { cartItems, setCartItems, setCartDetails } = useContext(CartStore);
  

  // Increase quantity
  const increaseQuantity = (id) => {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item
      )
    );
  };

  // Remove product
  const removeItem = (id) => {
    setCartItems((prevCart) =>
      prevCart.filter((item) => item.id !== id)
    );
  };

  // Calculate total items
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate subtotal
  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );


  setCartDetails({...totalItems, ...subtotal})


  return (
    <div className="min-h-screen bg-[#0b0c09] px-4 py-10 text-white sm:px-8 lg:px-16">

      {/* Header */}
      <div className="mb-10">
        <p className="mb-2 text-sm text-[#c4ff00]">
          YOUR SHOPPING BAG
        </p>

        <h1 className="text-3xl font-bold sm:text-4xl">
          Shopping Cart
        </h1>

        <p className="mt-2 text-sm text-white/50">
          You have {totalItems} items in your cart.
        </p>
      </div>

      {cartItems.length === 0 ? (

        /* Empty Cart */
        <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
          <ShoppingBag size={65} className="mb-5 text-[#c4ff00]" />

          <h2 className="text-2xl font-semibold">
            Your cart is empty
          </h2>

          <p className="mt-2 text-white/50">
            Looks like you haven't added anything yet.
          </p>

          <button
            onClick={() => window.history.back()}
            className="mt-6 flex items-center gap-2 rounded-full bg-[#c4ff00] px-6 py-3 font-semibold text-black hover:bg-[#d5ff3b]"
          >
            <ArrowLeft size={18} />
            Continue Shopping
          </button>
        </div>

      ) : (

        /* Cart Content */
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

          {/* Product List */}
          <div className="space-y-4 lg:col-span-2">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="flex flex-col gap-5 rounded-3xl border border-white/10 bg-[#12130f] p-5 sm:flex-row"
              >

                {/* Product Image */}
                <div className="flex h-44 shrink-0 items-center justify-center rounded-2xl bg-white p-5 sm:w-40">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-contain"
                  />
                </div>

                {/* Product Details */}
                <div className="flex flex-1 flex-col justify-between">

                  <div>
                    <p className="mb-2 text-xs capitalize text-[#c4ff00]">
                      {item.category}
                    </p>

                    <h2 className="text-lg font-semibold">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-sm text-white/40">
                      ${Number(item.price).toFixed(2)} / item
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

                    {/* Quantity Controls */}
                    <div className="flex items-center gap-4 rounded-full border border-white/10 px-4 py-2">

                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        aria-label="Decrease quantity"
                        className="text-white/70 hover:text-[#c4ff00]"
                      >
                        <Minus size={16} />
                      </button>

                      <span className="min-w-5 text-center">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        aria-label="Increase quantity"
                        className="text-white/70 hover:text-[#c4ff00]"
                      >
                        <Plus size={16} />
                      </button>

                    </div>

                    {/* Price and Remove */}
                    <div className="flex items-center gap-5">

                      <p className="font-semibold text-[#c4ff00]">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>

                      <button
                        onClick={() => removeItem(item.id)}
                        aria-label="Remove product"
                        className="text-red-400 transition hover:text-red-300"
                      >
                        <Trash2 size={19} />
                      </button>

                    </div>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-3xl border border-white/10 bg-[#12130f] p-6">

            <h2 className="mb-6 text-xl font-semibold">
              Order Summary
            </h2>

            <div className="space-y-4 text-sm">

              <div className="flex justify-between text-white/50">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="flex justify-between text-white/50">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-white/50">
                <span>Shipping</span>
                <span className="text-[#c4ff00]">Free</span>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="flex justify-between text-lg font-semibold">
                  <span>Total</span>
                  <span className="text-[#c4ff00]">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
              </div>

            </div>

            <button
              type="button"
              className="mt-7 w-full rounded-full bg-[#c4ff00] py-4 font-semibold text-black transition hover:bg-[#d5ff3b]"
            >
              Proceed to Checkout
            </button>

            <p className="mt-4 text-center text-xs text-white/30">
              Shipping and taxes calculated at checkout.
            </p>

          </div>

        </div>
      )}

    </div>
  );
};

export default CartPage;
