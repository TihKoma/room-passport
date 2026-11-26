import { BookingType } from 'features/AddRoom/model/types';

export const en = {
  addRoomButton: 'Add room',
  addRoomModal: {
    title: 'Create room',
    description:
      'An office must be filled out in the Meeting Rooms Passport. If there is no office, contact the administrator.',
    form: {
      nameRu: {
        label: 'Name (Ru)',
        tooltip: 'Specify local room name without floor number. Languages other than Russian are possible',
        placeholder: 'Enter name in Russian',
        validation: {
          required: 'Russian name is required',
        },
      },
      nameEn: {
        label: 'Name (En)',
        tooltip: 'Specify only English room name without floor number',
        placeholder: 'Enter name in English',
        validation: {
          required: 'English name is required',
        },
      },
      booking: {
        label: 'Booking',
        tooltip: 'Open — public room\nPrivate — restricted room\nOff — booking will not be enabled',
        options: {
          [BookingType.OPEN]: 'Open',
          [BookingType.PRIVATE]: 'Private',
          [BookingType.OFF]: 'Off',
        },
        placeholder: 'Select booking type',
        validation: {
          required: 'Select booking type',
        },
      },
      type: {
        label: 'Type',
        tooltip: 'More details about typing can be found on the wiki, room typing',
        placeholder: 'Select type',
        validation: {
          required: 'Select room type',
        },
      },
      office: {
        label: 'Office',
        placeholder: 'Select office',
        validation: {
          required: 'Select office',
        },
      },
      floor: {
        label: 'Floor',
        placeholder: 'Select floor',
        validation: {
          required: 'Select floor',
        },
      },
      roomNumber: {
        label: 'Room number',
        tooltip: 'Specify the room number assigned on the Staff map',
        placeholder: 'Enter room number',
        validation: {
          required: 'Room number is required',
          min: 'Room number must be greater than 0',
        },
      },
      buttons: {
        cancel: 'Cancel',
        submit: 'Create',
      },
    },
    notifications: {
      roomCreated: 'You added a new room',
    },
  },
};
