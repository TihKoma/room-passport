import { type AxiosError, isAxiosError } from 'axios';

import { notifyError } from 'shared/lib/notify';
import { rum } from 'shared/lib/rum';
import { type TAnyObject } from 'shared/lib/types';

import { t } from './handleError.i18n';

const isAxiosErrorWithData = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  error: any,
): error is Required<AxiosError<TAnyObject>> => {
  return isAxiosError(error) && typeof error.response?.data === 'object' && error.response.data !== null;
};

const handleStringValue = (value: unknown) => {
  if (typeof value === 'string') {
    return value;
  }

  return Array.isArray(value) ? value.join('\n') : '';
};

const getErrorDescription = (error: unknown) => {
  let description: string | null = null;

  if (typeof error === 'string') {
    description = error;
  }

  if (isAxiosError(error) && isAxiosErrorWithData(error)) {
    const data = error.response?.data;

    /** Стандартные ошибки */
    const details = data?.detail ?? data?.errorMessages ?? undefined;

    description = handleStringValue(details);

    /** Ошибки валидации */
    if (!description && data && typeof data === 'object') {
      description = Object.values(data).reduce<string>((accum, value) => {
        accum += handleStringValue(value);

        return accum;
      }, '');
    }
  }

  if (!description) {
    description = t('generalError');
  }

  return description;
};

type THandleErrorArgs = {
  error: unknown;
  message?: string;
  block: string;
  silent?: boolean;
};

export const handleError = (args: THandleErrorArgs) => {
  const { error, block, silent } = args;

  if (error instanceof Error && error.message === 'canceled') {
    return null;
  }

  const message = args.message ?? getErrorDescription(error);

  if (!silent) {
    notifyError(message);
  }

  rum.logError({
    error,
    additional: { message: message ?? '' },
    block: block ?? '',
  });

  return message;
};
