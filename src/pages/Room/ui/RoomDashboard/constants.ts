import { RoomWidget } from 'shared/const/widget';
import { arrayComplement } from 'shared/lib/array';

export const WIDGET_LAYOUT_COLUMNS: RoomWidget[][] = [
  [RoomWidget.INTEGRATIONS, RoomWidget.NETWORK_SETTINGS, RoomWidget.FIRMWARE],
  [RoomWidget.HARDWARE, RoomWidget.VIDEO],
  [RoomWidget.OPTIONS, RoomWidget.PAD],
];

export const WIDGET_LAYOUT_FULL_ROWS = arrayComplement(Object.values(RoomWidget), WIDGET_LAYOUT_COLUMNS.flat());

/*
 * todo: дефолтная высота  виджетов должна быть внутри самого виджета при реализации (чисто для скелетона)
 * когда будут реализованы основные виджеты, должен быть удален
 */
export const DEFAULT_WIDGET_HEIGHT: Record<RoomWidget, number> = {
  [RoomWidget.INTEGRATIONS]: 410,
  [RoomWidget.HARDWARE]: 470,
  [RoomWidget.OPTIONS]: 470,
  [RoomWidget.NETWORK_SETTINGS]: 460,
  [RoomWidget.VIDEO]: 290,
  [RoomWidget.PAD]: 130,
  [RoomWidget.FIRMWARE]: 150,
  [RoomWidget.GALLERY]: 270,
  [RoomWidget.LINKS]: 140,
};
