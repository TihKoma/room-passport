export enum FilterInputType {
  SELECT = 'select',
  BOOLEAN = 'boolean',
  RANGE = 'range',
}

export type TFilterModel = Record<string, TFilterModelItem>;

export type TFilterModelItem = {
  name: string;
  optionsFilterPlaceholder?: string;
  inputType: FilterInputType;
};

export type TFilterSelectTypeValue = {
  value: string;
};

export type TFilterBooleanTypeValue = {
  value: boolean;
};

export type TFilterRangeTypeValue = {
  from?: number | null;
  to?: number | null;
};

export type TFilterValuesType = TFilterSelectTypeValue | TFilterBooleanTypeValue | TFilterRangeTypeValue | null;

export type TFilterValues = Record<string, TFilterValuesType>;
export type TFilterEntityKey = keyof TFilterValues;
