import { type FC } from 'react';
import { useController } from 'react-hook-form';
// eslint-disable-next-line import/no-unresolved
import { type UseControllerProps } from 'react-hook-form/dist/types/controller';

import { type TWallpaperImage } from 'entities/Wallpaper';
import { ImageSelect } from 'features/ImageSelect';

type TFormImageSelectProps = {
  name: string;
  rules?: UseControllerProps['rules'];
  isWifiQrPresent?: boolean;
};

export const FormImageSelect: FC<TFormImageSelectProps> = (props) => {
  const { name, rules, isWifiQrPresent } = props;
  const {
    field: { value, onChange },
    formState: { errors },
  } = useController({ name, rules });

  const errorMessage = errors[name]?.message;

  const onImageChange = (image: TWallpaperImage | null) => {
    if (image) {
      onChange(image);
    }
  };

  return (
    <ImageSelect
      onChange={onImageChange}
      selectedImage={value ?? undefined}
      errorMessage={errorMessage as string | undefined}
      isWifiQrPresent={isWifiQrPresent}
    />
  );
};
