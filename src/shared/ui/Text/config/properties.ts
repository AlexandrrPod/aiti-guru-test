import cls from '../Text.module.css';
import { TextTagType } from '../types/TextTypes';

export const textClasses: Record<TextTagType, string> = {
  h1: cls.h1,
  h2: cls.h2,
  h3: cls.h3,
  p: cls.p,
  span: cls.span,
};
