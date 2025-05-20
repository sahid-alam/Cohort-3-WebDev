import { useRecoilState, useRecoilValue } from "recoil";
import { Minus, Plus, SettingsIcon } from "lucide-react";
import { cartItemsState } from "../store/cartItemsState";
import { cartTotalSelector } from "../store/cartTotalSelector";
import { styles } from "./AmazonStyleCart.module";
import { Header } from "./Header.jsx";
import { useState } from "react";
import { PurchaseModel } from "./PurchaseModel.jsx";

export const AmazonStyleCart = () => {
  const defaultImageUrl = "https://archive.org/download/placeholder-image/placeholder-image.jpg";

  const [cartItems, setCartItems] = useRecoilState(cartItemsState);
  const { total, itemCount } = useRecoilValue(cartTotalSelector);
  const [isModelOpen, setIsModelOpen ] = useState(false)

  const updateQuantity = (id, change) => {
    setCartItems((prevItem) =>
      prevItem.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      )
    );
    // Math.max : Prevents negative or 0 quantity. 1 (minimum allowed)
  };
  const removeItem = (id) => {
    setCartItems((prevItem) => prevItem.filter((item) => item.id !== id));
  };
    console.log(cartItems)

  const handleCheckout = ( ) => {
    setIsModelOpen(true)
  }

  const handlePurchaseComplete = () => {
    setIsModelOpen(false)
    setCartItems([]);
  }


  return (
    <div>
      <Header itemCount={itemCount}/>
        <main style={styles.main}>
          <div style={styles.cartAndSummary}>
            <h2 style={styles.heading}>Shopping Cart</h2>
            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              <div>
                {cartItems.map((item) => (
                  <div key={item.id} style={styles.item}>
                    <img
                      src={item.image || defaultImageUrl}
                      alt={item.name}
                      style={styles.itemImage}
                    />
                    <div style={{flexGrow: 1}}>
                      <h3>{(item.name).substring(0,18)}</h3>
                      <p style={{ color: '#48bb78' }}>In Stock</p>
                      <div style={styles.quantityControls}>
                        <button
                          style={styles.button}
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus size={16} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          style={styles.button}
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus size={16} />
                        </button>
                        <button
                          style={styles.button}
                          onClick={() => removeItem(item.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                    <div>
                        <p>₹ {item.price.toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={styles.cartAndSummary}>
            <h3 style={styles.heading}>Order Summary</h3>
            <div style={styles.totalAndSummary}>
              <span>Items ({itemCount}):</span>
              <span>₹ {total}</span>
            </div>
            <div style={styles.totalAndSummary}>
              <span>Order Total:</span>
              <span>₹ {total}</span>
            </div>
            <button
              style={styles.proceedButton}
              onClick={handleCheckout}
              disabled={cartItems.length === 0}
            >
              Proceed to Buy
            </button>
          </div>
        </main>

        {  isModelOpen && ( 
                < PurchaseModel handlePurchaseComplete={handlePurchaseComplete} total={total}/>
            )
        }
    </div>
  );
};
