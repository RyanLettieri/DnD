import React, { useEffect, useState } from 'react';
import { isStoredPortrait, loadPortraitBlob } from '../utils/portraitStore';

const PortraitImage = ({ src, alt = '', className = '', ...props }) => {
  const [resolvedSrc, setResolvedSrc] = useState(src || '/default-adventurer-portrait.svg');

  useEffect(() => {
    let active = true;
    let objectUrl = null;

    if (!isStoredPortrait(src)) {
      setResolvedSrc(src || '/default-adventurer-portrait.svg');
      return () => { active = false; };
    }

    loadPortraitBlob(src).then(blob => {
      if (!active || !blob) return;
      objectUrl = URL.createObjectURL(blob);
      setResolvedSrc(objectUrl);
    }).catch(() => {
      if (active) setResolvedSrc('/default-adventurer-portrait.svg');
    });

    return () => {
      active = false;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [src]);

  return <img src={resolvedSrc} alt={alt} className={className} {...props} />;
};

export default PortraitImage;
