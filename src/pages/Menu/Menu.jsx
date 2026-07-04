import { useState } from 'react';
import SearchBar from '../../components/SearchBar/SearchBar';
import CategoryFilter from '../../components/CategoryFilter/CategoryFilter';
import PizzaCard from '../../components/PizzaCard/PizzaCard';
import Loader from '../../components/Loader/Loader';
import ErrorMessage from '../../components/ErrorMessage/ErrorMessage';
import usePizzas from '../../hooks/usePizzas';
import { categories } from '../../data/categories';
import './Menu.css';

function Menu() {
  const { pizzaList, isLoading, error, refetch } = usePizzas();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Filter pizzas by search and category
  const filteredPizzas = pizzaList.filter((pizza) => {
    const matchesSearch = pizza.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === 'all' || pizza.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="menu-page">
      <div className="container">
        <h1 className="menu-title">Our Menu</h1>
        <p className="menu-subtitle">
          Browse our full selection of handcrafted pizzas
        </p>

        {/* Search and filter controls */}
        <div className="menu-controls">
          <SearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
          />
        </div>

        {/* Pizza list */}
        {isLoading && <Loader message="Fetching the menu..." />}
        {error && <ErrorMessage message={error} onRetry={refetch} />}

        {!isLoading && !error && (
          <>
            {filteredPizzas.length === 0 ? (
              <div className="no-results">
                <p>No pizzas found. Try a different search or category.</p>
              </div>
            ) : (
              <div className="pizza-grid">
                {filteredPizzas.map((pizza) => (
                  <PizzaCard key={pizza.id} pizza={pizza} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default Menu;
