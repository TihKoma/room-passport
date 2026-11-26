import { toaster } from './index';
import { t } from './notify.i18n';

export const notifySuccess = (message?: string | null) => {
  return toaster.add({
    theme: 'success',
    content: message ?? t('success'),
    name: 'success',
  });
};
