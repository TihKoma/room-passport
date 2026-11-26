import { toaster } from './index';
import { t } from './notify.i18n';

export const notifyError = (message?: string | null) => {
  return toaster.add({
    theme: 'danger',
    content: message ?? t('error'),
    name: 'error',
  });
};
