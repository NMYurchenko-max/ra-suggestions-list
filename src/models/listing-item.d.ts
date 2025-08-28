/**
 *Интерфейс, представляющий элемент листинга с дополнительными свойствами.
 *
 *@property {number} listing_id -уникальный идентификатор для листинга.
 *@property {string} [url] -URL на страницу листинга.
 *@property {Object} [Mainimage] -Основное изображение списка.
 *@property {string} mainimage.url_570xn -URL -адрес для изображения размером 570xn.
 *@property {String} [title] -заголовок списка.
 *@property {String} [currency_code] -код валюты по цене.
 *@property {string} [цена] -цена списка.
 *@property {number} [Количество] -доступное количество списка.
 *@property {неизвестно} [key: string] -Дополнительные свойства не явно определены.
 */
export interface ListingItem {
  listing_id: number;
  url?: string;
  MainImage?: { url_570xN: string; [key: string]: unknown }
  title?: string;
  currency_code?: string;
  price?: string;
  quantity?: number;

  [key: string]: unknown;
}
