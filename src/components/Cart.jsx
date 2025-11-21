import { useDispatch, useSelector } from "react-redux";
import { removeToCart } from "../store/cartSlice";

const Cart = () => {
  const itemsCart = useSelector((state) => state.cartSlice.cartItem);
  const dispatch = useDispatch();

  return (
    <div className="max-w-4xl mx-auto mt-10">
      {itemsCart.length === 0 ? (
        <p className="font-bold text-2xl text-red-700">No Items in the Cart</p>
      ) : (
        <div className="flex flex-col gap-10">
          {itemsCart.map((item) => (
            <div
              className="flex shadow-md pr-5 hover:shadow-lg transition rounded-xl p-4"
              key={item.id}
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt="No Items"
                className="w-32 h-32 object-contain"
              />

              {/* DETAILS */}
              <div className="flex-1 pl-8">
                <h1 className="font-semibold text-lg">{item.title}</h1>
                <p>
                  <b>Price:</b> ${item.price}
                </p>
                <p className="text-gray-700">Quantity: {item.quantity}</p>

                {/* REMOVE BUTTON FIXED */}
                <button
                  className="text-white bg-red-600 px-4 py-1 mt-3 rounded-lg font-bold hover:bg-red-700"
                  onClick={() => dispatch(removeToCart(item.id))}
                >
                  Remove
                </button>
              </div>

              {/* SUBTOTAL */}
              <div className="text-right">
                <p className="text-xl font-bold text-green-700">
                  ${item.quantity * item.price}
                </p>
                <p className="text-gray-400 text-sm">Subtotal</p>
              </div>
            </div>
          ))}

          {/* TOTAL PRICE */}
          <div className="text-right mt-5">
            <h2 className="font-bold text-2xl">
              Total: $
              {itemsCart.reduce(
                (total, item) => total + item.price * item.quantity,
                0
              )}
            </h2>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
