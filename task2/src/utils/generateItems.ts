// Определяем интерфейс Item и экспортируем его, чтобы он был доступен в компонентах
export interface Item {
  id: number;
  title: string;
  description: string;
  category: string;
}

/**
 * Функция для генерации большого массива данных.
 * Используется для тестирования производительности и виртуализации.
 */
export function generateItems(count: number): Item[] {
  const categories = ["Tech", "Science", "Business", "Sports", "Entertainment"];
  const items: Item[] = [];

  for (let i = 0; i < count; i++) {
    items.push({
      id: i,
      title: `Item ${i + 1}`,
      description: `Это подробное описание для элемента номер ${i + 1}, созданное для проверки производительности списка.`,
      category: categories[Math.floor(Math.random() * categories.length)],
    });
  }

  return items;
}