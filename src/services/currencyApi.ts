import axios from 'axios';

export const convertCurrencyBOG = async (amount: number, from: string = 'GEL', to: string = 'USD'): Promise<number> => {
  try {
    const response = await axios.get(`https://api.bog.ge/docs/en/${to}/${from}/${amount}`);
    if (response.data && response.data.amount) {
      return response.data.amount;
    }
    return from === 'GEL' ? Number((amount / 2.7).toFixed(2)) : Number((amount * 2.7).toFixed(2));
  } catch (error) {
    console.warn('BOG API fallback used:', error);
    return from === 'GEL' ? Number((amount / 2.7).toFixed(2)) : Number((amount * 2.7).toFixed(2));
  }
};