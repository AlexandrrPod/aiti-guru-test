import { ReactNode } from 'react';

import { Classes, clsf } from '@/shared/lib/clsf';
import { textClasses } from '@/shared/ui/Text/config/properties';

import { TextTagType } from './types/TextTypes';

interface TextProps {
  children: ReactNode;
  tag?: TextTagType;
  className?: string;
}

export const Text = ({ tag = 'p', children, className = '' }: TextProps) => {
  const Tag = tag;

  const classes: Classes = [className, textClasses[tag]];

  return <Tag className={clsf('', classes)}>{children}</Tag>;
};

Text.displayName = 'Text';
