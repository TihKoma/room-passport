/** Возвращает разность массивов - список элементов, которые есть в первом массиве, но нет во втором */
export const arrayComplement = <T>(firstArray: T[], secondArray: T[]): T[] => {
  return firstArray.filter((item) => !secondArray.includes(item));
};

/**
 * Фильтрует и преобразует массив в одном цикле
 * @param {array} array Массив для обработки
 * @param {function} filterFunction Функция фильтрации
 * @param {function} mapFunction Функция преобразования
 */
export const filterMap = <T, U = T>(
  array: T[],
  filterFunction?: (item: T, index: number) => boolean,
  mapFunction?: (item: T, index: number) => U,
): U[] => {
  return array.reduce<U[]>((accumulator, item, index) => {
    if (filterFunction && filterFunction(item, index) === false) {
      return accumulator;
    }

    const newItem = mapFunction ? mapFunction(item, index) : (item as unknown as U);

    accumulator.push(newItem);

    return accumulator;
  }, []);
};
