import { BookingType } from 'features/AddRoom/model/types';

export const ru = {
  addRoomButton: 'Добавить переговорку',
  addRoomModal: {
    title: 'Добавить новую переговорку',
    description:
      'Потребуется наличие заполненного офиса в Паспорте Переговорных. Если офиса нет, обратитесь  к администратору.',
    form: {
      nameRu: {
        label: 'Название (Ru)',
        tooltip: 'Укажите локальное именование комнаты без номера этажа. Возможны языки отличные от русского',
        placeholder: 'Введите название на русском',
        validation: {
          required: 'Название на русском обязательно',
        },
      },
      nameEn: {
        label: 'Название (En)',
        tooltip: 'Укажите только англоязычное именование комнаты без номера этажа',
        placeholder: 'Введите название на английском',
        validation: {
          required: 'Название на английском обязательно',
        },
      },
      booking: {
        label: 'Бронирование',
        tooltip: 'Open — общедоступная комната\nPrivate — ограниченная комната\nOff — бронирование не будет включено',
        options: {
          [BookingType.OPEN]: 'Open',
          [BookingType.PRIVATE]: 'Private',
          [BookingType.OFF]: 'Off',
        },
        placeholder: 'Выберите вариант брони',
        validation: {
          required: 'Выберите тип бронирования',
        },
      },
      type: {
        label: 'Тип',
        tooltip: 'Подробнее можно посмотреть про типизацию на вики, типизация переговорок',
        placeholder: 'Выберите тип',
        validation: {
          required: 'Выберите тип переговорки',
        },
      },
      office: {
        label: 'БЦ',
        placeholder: 'Выберите БЦ',
        validation: {
          required: 'Выберите БЦ',
        },
      },
      floor: {
        label: 'Этаж',
        placeholder: 'Выберите этаж',
        validation: {
          required: 'Выберите этаж',
        },
      },
      roomNumber: {
        label: 'Номер комнаты',
        tooltip: 'Укажите номер помещения, назначенный на карте Стафф',
        placeholder: 'Введите номер комнаты',
        validation: {
          required: 'Номер комнаты обязателен',
          min: 'Номер комнаты должен быть больше 0',
        },
      },
      buttons: {
        submit: 'Добавить',
      },
    },
    notifications: {
      roomCreated: 'Вы добавили новую переговорку',
    },
  },
};
