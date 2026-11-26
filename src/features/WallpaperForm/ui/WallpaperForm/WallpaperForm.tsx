import { Alert } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import { type FC, useEffect } from 'react';
import { FormProvider, useForm, useWatch } from 'react-hook-form';

import { FormImageSelect } from 'features/ImageSelect';
import { FormLocationsTreeCheckbox } from 'features/LocationsTreeCheckbox/ui/FormLocationsTreeCheckbox';
import { TEST_ID } from 'shared/const/testid';
import { FormField, FormSwitch, FormTextArea, FormTextInput } from 'shared/ui/components';
import { Loader } from 'shared/ui/components/Loader';

import { useTranslation } from '../../WallpaperForm.i18n';
import { WALLPAPER_FORM_ID } from '../../const';
import { type TWallpaperFormData } from '../../model/types';

import s from './WallpaperForm.module.scss';

type TWallpaperFormProps = {
  onSubmit: (data: TWallpaperFormData) => void;
  className?: string;
  defaultValues?: Partial<TWallpaperFormData>;
  isLoading?: boolean;
  isDefault?: boolean;
};

export const WallpaperForm: FC<TWallpaperFormProps> = ({
  onSubmit,
  className,
  defaultValues,
  isLoading,
  isDefault,
}) => {
  const { t } = useTranslation();

  const form = useForm<TWallpaperFormData>({
    defaultValues: {
      title: defaultValues?.title ?? '',
      description: defaultValues?.description ?? null,
      image: defaultValues?.image ?? null,
      isWifiQrPresent: defaultValues?.isWifiQrPresent ?? false,
      locationsTree: defaultValues?.locationsTree ?? [],
    },
  });

  const { handleSubmit, control, setValue } = form;
  const watchedImage = useWatch({ control, name: 'image' });
  const isWifiQrPresent = useWatch({ control, name: 'isWifiQrPresent' }) ?? false;

  useEffect(() => {
    if (!watchedImage) {
      setValue('isWifiQrPresent', false);
    }
  }, [watchedImage, setValue]);

  return isLoading ? (
    <Loader />
  ) : (
    <FormProvider {...form}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={clsx(className, s.form)}
        id={WALLPAPER_FORM_ID}
        data-qa={TEST_ID.wallpapersListPage.wallpaperForm}
      >
        <FormField label={t('titleLabel')} required variant={'horizontal'}>
          <FormTextInput
            rules={{ required: t('fieldRequired') }}
            name={'title'}
            placeholder={t('titlePlaceholder')}
            size={'l'}
            maxLength={80}
          />
        </FormField>

        <FormField label={t('descriptionLabel')} variant={'horizontal'} required>
          <FormTextArea
            rules={{ required: t('fieldRequired') }}
            name={'description'}
            placeholder={t('descriptionPlaceholder')}
            size={'l'}
            minRows={3}
            maxLength={250}
          />
        </FormField>

        <FormField label={t('imageLabel')} className={s.imageField} required variant={'horizontal'}>
          <FormImageSelect rules={{ required: t('fieldRequired') }} name={'image'} isWifiQrPresent={isWifiQrPresent} />
        </FormField>

        {watchedImage ? (
          <FormField label={t('wifiQrToggleLabel')} variant={'horizontal'} className={s.wifiQrField}>
            <FormSwitch name={'isWifiQrPresent'} />
          </FormField>
        ) : null}

        {isDefault ? (
          <Alert theme={'info'} message={t('defaultWallpaperInfoMessage')} />
        ) : (
          <FormField label={t('locationsTreeLabel')} variant={'horizontal'}>
            <FormLocationsTreeCheckbox name={'locationsTree'} />
          </FormField>
        )}
      </form>
    </FormProvider>
  );
};
