import { CloudArrowUpIn } from '@gravity-ui/icons';
import { Button, Text } from '@gravity-ui/uikit';
import { clsx } from 'clsx';
import mime from 'mime';
import {
  type ChangeEventHandler,
  type DragEvent,
  type FC,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';

import { useTranslation } from './FileDropZone.i18n';
import { useDisabledDropEffect } from './useDisableDropEffect';

import s from './FileDropZone.module.scss';

export type TFileDropZoneProps = {
  /** mime types without dot (e.g. ['png', 'jpg', 'webp']) */
  accept?: string[];
  onChange: (files: File[] | null) => void;
  dropZoneClassName?: string;
  previewContainerClassName?: string;
  placeholder: ReactNode;
  inputId?: string;
  errorMessage?: string;
  value: File[] | null;
  qa?: string;
};

export const FileDropZone: FC<TFileDropZoneProps> = (props) => {
  const {
    onChange,
    accept,
    placeholder,
    inputId,
    dropZoneClassName,
    previewContainerClassName,
    errorMessage,
    value,
    qa,
  } = props;
  const { t } = useTranslation();

  useDisabledDropEffect();

  const [isDragOver, setIsDragOver] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const imageUrl = useMemo(() => {
    return value?.[0] ? URL.createObjectURL(value[0]) : '';
  }, [value]);

  const acceptedTypesString = useMemo(() => {
    return accept?.map((type) => `.${type}`).join(', ') ?? '';
  }, [accept]);

  const onInputChange: ChangeEventHandler<HTMLInputElement> = (event) => {
    const { files } = event.currentTarget;

    if (files?.length) {
      onChange?.([...files]);
    }

    event.currentTarget.value = '';
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    setIsDragOver(false);

    const files = [...(event.dataTransfer.files ?? [])].filter((file) => {
      const fileExtension = mime.getAllExtensions(file.type);

      return !accept || accept.some((acceptedType) => fileExtension?.has(acceptedType));
    });

    if (files.length > 0) {
      onChange?.(files);
    }
  };

  const onDragOver = () => {
    setIsDragOver(true);
  };

  const onDragLeave = () => {
    setIsDragOver(false);
  };

  const onUploadButtonClick = () => {
    fileInputRef.current?.click();
  };

  const onResetButtonClick = () => {
    onChange?.(null);
  };

  useEffect(() => {
    return () => {
      if (imageUrl) {
        URL.revokeObjectURL(imageUrl);
      }
    };
  }, [imageUrl]);

  return (
    <div className={s.root}>
      {!value || value.length === 0 ? (
        <>
          <div
            onDrop={onDrop}
            onDragOver={onDragOver}
            onDragLeave={onDragLeave}
            className={clsx(s.dropZone, dropZoneClassName, {
              [s.dragOver]: isDragOver,
              [s.error]: Boolean(errorMessage),
            })}
            data-qa={qa}
          >
            <CloudArrowUpIn className={s.icon} />
            <Text variant={'subheader-1'}>{placeholder}</Text>

            {accept && accept.length > 0 ? (
              <Text variant={'body-short'} color={'secondary'}>
                {t('accept')}: {accept.join(', ')}
              </Text>
            ) : null}

            <Button size={'m'} className={s.uploadButton} onClick={onUploadButtonClick}>
              {t('upload')}
            </Button>

            <input
              id={inputId}
              type={'file'}
              onChange={onInputChange}
              className={s.input}
              accept={acceptedTypesString}
              ref={fileInputRef}
            />
          </div>

          {errorMessage ? (
            <Text variant={'body-1'} color={'danger'}>
              {errorMessage}
            </Text>
          ) : null}
        </>
      ) : (
        <div className={clsx(s.previewContainer, previewContainerClassName)}>
          <img className={s.previewImage} src={imageUrl} alt={value?.[0]?.name} />
          <Button size={'m'} view={'raised'} className={s.resetButton} onClick={onResetButtonClick}>
            {t('change')}
          </Button>
        </div>
      )}
    </div>
  );
};
