import { useEffect } from 'react';

/** Предотвращает открытие файла в браузере на случай, если его дропнули вне DropArea */
export const useDisabledDropEffect = () => {
  useEffect(() => {
    const preventEvent = (event: DragEvent) => {
      event.preventDefault();
      event.stopPropagation();
    };

    globalThis.addEventListener('dragover', preventEvent);
    globalThis.addEventListener('drop', preventEvent);

    return () => {
      globalThis.removeEventListener('dragover', preventEvent);
      globalThis.removeEventListener('drop', preventEvent);
    };
  }, []);
};
