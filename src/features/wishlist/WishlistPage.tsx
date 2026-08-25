import React from 'react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { removeFromWishlist, clearWishlist } from './wishlistSlice';
import { addToCart } from '../cart/cartSlice';

export const WishlistPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector(state => state.wishlist);

  return (
    <div style={{ padding: '30px', maxWidth: '800px', margin: '0 auto' }}>
      <h2>❤️ სურვილების სია (Wishlist)</h2>
      {items.length === 0 ? (
        <p>სურვილების სია ცარიელია</p>
      ) : (
        <>
          <button 
            onClick={() => dispatch(clearWishlist())} 
            style={{ marginBottom: '15px', background: '#e74c3c', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer' }}
          >
            სიის გასუფთავება
          </button>
          
          {items.map(animal => (
            <div key={animal.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', background: '#fff', marginBottom: '10px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
              <div>
                <h3>{animal.name}</h3>
                <p>₾{animal.priceGEL} / ${animal.priceUSD}</p>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button 
                  onClick={() => dispatch(addToCart(animal))}
                  style={{ background: '#2ecc71', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  კალათაში დამატება
                </button>
                <button 
                  onClick={() => dispatch(removeFromWishlist(animal.id))}
                  style={{ background: '#e74c3c', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '4px', cursor: 'pointer' }}
                >
                  წაშლა
                </button>
              </div>
            </div>
          ))}
        </>
      )}
    </div>
  );
};