import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { AvatarCropModal } from '@/components/molecule/AvatarCropModal';

describe('AvatarCropModal Molecule', () => {
  it('deve renderizar o modal de recorte e permitir fechar ao cancelar', () => {
    const onClose = vi.fn();
    const onConfirm = vi.fn();

    render(
      <AvatarCropModal
        imageSrc="https://example.com"
        onClose={onClose}
        onConfirm={onConfirm}
      />
    );

    expect(screen.getByRole('dialog', { name: /recortar avatar/i })).toBeInTheDocument();

    const zoomSlider = screen.getByLabelText(/zoom do avatar/i);
    fireEvent.change(zoomSlider, { target: { value: '2' } });
    expect(zoomSlider).toHaveValue('2');

    fireEvent.click(screen.getByRole('button', { name: /cancelar/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
