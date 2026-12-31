'use client';

import { useState } from 'react';
import Cropper from 'react-easy-crop';
import { X, ZoomIn, Check } from 'lucide-react';
import { getCroppedImageBlob, type Area } from '@/lib/utils/cropImage';
import { Button } from '@/components/atom/Button';
import { useI18n } from '@/i18n/I18nProvider';

interface AvatarCropModalProps {
  imageSrc: string;
  onClose: () => void;
  onConfirm: (croppedBlob: Blob) => Promise<void>;
}

export function AvatarCropModal({ imageSrc, onClose, onConfirm }: AvatarCropModalProps) {
  const { t } = useI18n();
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!croppedAreaPixels) return;
    setIsSaving(true);
    try {
      const blob = await getCroppedImageBlob(imageSrc, croppedAreaPixels);
      await onConfirm(blob);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('avatar.dialogLabel')}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
    >
      <div className="tetsu-metal-card w-full max-w-md overflow-hidden rounded-sm">
        <div className="flex items-center justify-between border-b border-tetsu-border px-5 py-4">
          <h3 className="font-display text-lg font-bold uppercase text-tetsu-text">
            {t('avatar.title')}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('avatar.close')}
            className="text-tetsu-muted hover:text-tetsu-text cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Área Interativa de Recorte */}
        <div className="relative h-72 w-full bg-tetsu-bg">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            cropShape="round"
            showGrid={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={(_area, pixels) => setCroppedAreaPixels(pixels)}
          />
        </div>

        {/* Controle de Zoom e Ações */}
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3">
            <ZoomIn className="h-4 w-4 text-tetsu-accent shrink-0" />
            <input
              type="range"
              aria-label={t('avatar.zoom')}
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-full accent-(--color-tetsu-accent) cursor-pointer"
            />
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="ghost" size="sm" onClick={onClose} disabled={isSaving}>
              {t('avatar.cancel')}
            </Button>
            <Button size="sm" onClick={handleSave} isLoading={isSaving}>
              <Check className="h-4 w-4" />
              <span>{t('avatar.save')}</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
