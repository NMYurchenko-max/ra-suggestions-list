//component/Listing.tsx
import cn from 'classnames';
import { type ListingItem } from "../models/listing-item.d";

/**
 * Реквизит для компонента листинга.
 *@Property {String} [className] -Необязательное имя класса CSS,
  чтобы применить к контейнеру листинга.
 *@property {listingitem []} элементы -массив элементов,
  которые будут отображаться в списке.
 */
interface ListingProps {
  className?: string;
  items: ListingItem[];
}

/**
 *Определяет имя класса CSS на основе количества элемента листинга.
 *@param Количество -количество элемента листинга.
 *@returns Соответствующее имя класса CSS
  ('Level Low', 'Level-Medium', 'level-High') или неопределенное,
  если количество является фальсификацией.
 */
const levelClassName = (quantity: ListingItem['quantity']): string | undefined => {
  if (!quantity) {
    return undefined;
  }

  if (quantity <= 10) {
    return 'level-low';
  }

  if (quantity <= 20) {
    return 'level-medium';
  }

  return 'level-high';

}
/***Форматирует цену с соответствующим символом или кодом валюты.
 *@param Price -Цена до формата.
 *@param currency_code -код валюты (например, «USD», «EUR»),
  чтобы определить символ или суффикс.
 *@returns Форматированная строка с символом или кодом цены и валюты,
  или неопределенная, если цена не предоставлена.
 */
const priceIncludingCurrency = (price: ListingItem['price'], currency_code: ListingItem['currency_code']): string | undefined => {
  if (!price) {
    return undefined;
  }

  switch (currency_code) {
    case 'USD':
      return `$${price}`;
    case 'EUR':
      return `€${price}`;
    default:
      return `${price} ${currency_code || ''}`;
  }
}
/**
 *Нормализует заголовок элемента листинга, усеив его до 50 символов,
  если он превышает эту длину.
 *@param title -заголовок элемента листинга для нормализации.
 *@returns Нормализованный заголовок, при необходимости,
  усечен до 50 символов с эллипсисом или исходным заголовком,
  если это 50 символов или меньше. Возвращает неопределенные,
  если заголовок не определен.
 */
const titleNormalization = (title: ListingItem['title']): string | undefined => {
  if (title && title.length > 50) {
    return title.slice(0, 50) + '…';
  }

  return title;
}

/**
 * Отдает список предметов на основе предоставленных реквизитов.
 *@param элементы -массив объектов элемента, которые будут отображаться.
  Каждый элемент должен иметь свойства, такие как `listing_id`,` state`, `url`,
  ` title`, `mainimage`,` price`, `currency_code` и` suctity '.
 *@returns React Component, который отображает список элементов с их деталями.
 */
function Listing({ items = [] }: ListingProps) {
  return (
    <div className="item-list">
      {items.map((item) => (
        <div className={cn("item", item.state === "removed" && "hidden")} key={item.listing_id}>
          <div className="item-image">
            <a href={item.url}>
              <img alt={item.title} src={item.MainImage?.url_570xN} />
            </a>
          </div>
          <div className="item-details">
            <p className="item-title">{titleNormalization(item.title)}</p>
            <p className="item-price">{priceIncludingCurrency(item.price, item.currency_code)}</p>
            <p className={cn("item-quantity", levelClassName(item.quantity))}>{item.quantity} left</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Listing;
