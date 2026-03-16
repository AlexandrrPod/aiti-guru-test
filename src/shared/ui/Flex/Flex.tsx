import { HTMLAttributes, ReactNode, Ref } from 'react';

import { Classes, clsf } from '../../lib/clsf';
import { alignPos, flexDirection, justifyPos } from './config/properties';
import cls from './Flex.module.css';
import { AlignType, DirectionType, JustifyType } from './types/FlexTypes';

interface FlexProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  justify?: JustifyType;
  align?: AlignType;
  direction?: DirectionType;
  gap?: number | string;
  isWrap?: boolean;
  ref?: Ref<HTMLDivElement>;
  className?: string;
}

export const Flex = ({
  children,
  className,
  align = 'start',
  justify = 'start',
  direction = 'row',
  gap,
  isWrap,
  style,
  ref,
  id,
  ...otherProps
}: FlexProps) => {
  const classes: Classes = [className, justifyPos[justify], alignPos[align], flexDirection[direction]];

  return (
    <div
      id={id}
      ref={ref}
      style={{ flexWrap: isWrap ? 'wrap' : 'nowrap', gap, ...style }}
      className={clsf(cls['flex-box'], classes)}
      {...otherProps}
    >
      {children}
    </div>
  );
};

Flex.displayName = 'Flex';
