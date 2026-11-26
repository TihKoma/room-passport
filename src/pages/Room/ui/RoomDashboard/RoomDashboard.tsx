import { type FC, createElement } from 'react';

import { WidgetCard } from 'features/Widget';
import { RoomWidget } from 'shared/const/widget';

import { DEFAULT_WIDGET_HEIGHT, WIDGET_LAYOUT_COLUMNS, WIDGET_LAYOUT_FULL_ROWS } from './constants';

import s from './RoomDashboard.module.scss';

const COMPONENT_BY_WIDGET: Record<RoomWidget, FC> = {
  // здесь будут добавляться реализации виджетов
  ...(Object.fromEntries(
    Object.values(RoomWidget).map(
      (widget) =>
        [
          widget,
          () => (
            <WidgetCard title={widget} footerButton={{ title: 'More button', onClick: () => null }}>
              <div style={{ height: DEFAULT_WIDGET_HEIGHT[widget] }}>{widget}</div>
            </WidgetCard>
          ),
        ] as const,
    ),
  ) as unknown as Record<RoomWidget, FC>),
};

export const RoomDashboard: FC = () => {
  return (
    <div className={s.root}>
      {Object.entries(WIDGET_LAYOUT_COLUMNS).map(([column, widgets]) => (
        <div key={column} className={s.column}>
          {widgets.map((widget) => (
            <div key={widget} style={{ gridArea: widget.toLowerCase() }}>
              {createElement(COMPONENT_BY_WIDGET[widget])}
            </div>
          ))}
        </div>
      ))}
      {WIDGET_LAYOUT_FULL_ROWS.map((widget) => (
        <div key={widget} style={{ gridArea: widget.toLowerCase() }}>
          {createElement(COMPONENT_BY_WIDGET[widget])}
        </div>
      ))}
    </div>
  );
};
