import React from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { updateQuantity, removeFromCart, executeBuyNow } from './cartSlice';
import styles from './CartPage.module.css';

export const CartPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector(state => state.cart);

  const totalGEL = items.reduce((sum, item) => sum + item.animal.priceGEL * item.quantity, 0);
  const totalUSD = items.reduce((sum, item) => sum + item.animal.priceUSD * item.quantity, 0);

  return (
    <div className={styles.container}>
      <h2>🛒 ჩემი კალათა</h2>
      {items.length === 0 ? (
        <p>კალათა ცარიელია</p>
      ) : (
        <>
          {items.map(item => (
            <div key={item.animal.id} className={styles.cartItem}>
              <div>
                <h3>{item.animal.name}</h3>
                <p>₾{item.animal.priceGEL} / ${item.animal.priceUSD} (მარაგშია: {item.animal.stock})</p>
              </div>
              <div className={styles.controls}>
                <button className={styles.qtyBtn} onClick={() => dispatch(updateQuantity({ id: item.animal.id, delta: -1 }))}>-</button>
                <span>{item.quantity}</span>
                <button className={styles.qtyBtn} onClick={() => dispatch(updateQuantity({ id: item.animal.id, delta: 1 }))}>+</button>
                <button className={styles.deleteBtn} onClick={() => dispatch(removeFromCart(item.animal.id))}>წაშლა</button>
              </div>
            </div>
          ))}

          <h3>სულ ჯამი: ₾{totalGEL.toFixed(2)} / ${totalUSD.toFixed(2)}</h3>
          <button className={styles.buyBtn} onClick={() => dispatch(executeBuyNow())}>
            ყიდვა (Buy Now)
          </button>
        </>
      )}
    </div>
  );
};