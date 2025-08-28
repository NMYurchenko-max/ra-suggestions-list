import React from 'react';
import Listing from './components/Listing';
import data from './data/etsy.json';
import type { ListingItem } from './models/listing-item.d';

/**
 * Главный компонент приложения, отображающий список товаров Etsy.
 * Использует данные из JSON файла и передает их в компонент Listing.
 * 
 * @component
 * @returns  React компонент с отображением списка товаров, JSX.Element
 */
const App: React.FC = () => {
  // Преобразуем импортированные данные к типу ListingItem[]
  const items = data as unknown as ListingItem[];

  // Основной рендеринг компонента с передачей данных в Listing
  return (
    <div className="wrapper">
      <Listing items={items} />
    </div>
  )
}

export default App
