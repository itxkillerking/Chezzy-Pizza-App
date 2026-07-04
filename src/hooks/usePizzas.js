import { useState, useEffect } from 'react';
import { fetchMenu } from '../services/api';
import { getCategoryForPizza } from '../data/categories';

// Custom hook to fetch pizzas from the API
function usePizzas() {
  const [pizzaList, setPizzaList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadPizzas();
  }, []);

  async function loadPizzas() {
    try {
      setIsLoading(true);
      setError(null);

      const data = await fetchMenu();

      // Attach category to each pizza
      const pizzasWithCategory = data.map((pizza) => ({
        ...pizza,
        category: getCategoryForPizza(pizza.id),
      }));

      setPizzaList(pizzasWithCategory);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  return { pizzaList, isLoading, error, refetch: loadPizzas };
}

export default usePizzas;
