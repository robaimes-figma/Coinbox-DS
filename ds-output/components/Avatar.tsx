import React from 'react';
import { mergeStyles } from '../utils/styles';

export type AvatarSize = 's' | 'm' | 'l' | 'xl' | 'xxl' | 'xxxl';

export function Avatar({
  src,
  alt,
  initials,
  size = 'm',
}: {
  src?: string;
  alt?: string;
  initials?: string;
  size?: AvatarSize;
}) {
  const dim = `var(--avatarSize-${size}, var(--iconSize-m))`;
  return (
    <div
      style={mergeStyles({
        width: dim,
        height: dim,
        borderRadius: '50%',
        overflow: 'hidden',
        backgroundColor: 'var(--color-bgPrimaryWash)',
        color: 'var(--color-fgPrimary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 'var(--fontSize-caption)',
        fontWeight: 600,
        flexShrink: 0,
      })}
    >
      {src ? <img src={src} alt={alt ?? ''} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : initials}
    </div>
  );
}
