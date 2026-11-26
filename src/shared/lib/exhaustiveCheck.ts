import { rum } from './rum';

/**
 * Метод используется для проверки исчерпывающего перебора всех возможных вариантов в switch по дискриминирующему типу.
 * Если добавится новый вариант типа и не будет обработан в switch, TypeScript выдаст ошибку компиляции.
 * Помогает своевременно замечать необработанные случаи при изменении union-типов.
 */
export const exhaustiveCheck = (value: never, block: string) => {
  rum.logError({
    block,
    error: new Error('Exhaustive check error'),
    additional: { value },
  });
};
