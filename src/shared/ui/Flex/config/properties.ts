import cls from '../Flex.module.css';
import { AlignType, DirectionType, JustifyType } from '../types/FlexTypes';

export const justifyPos: Record<JustifyType, string> = {
  around: cls['justify-around'],
  between: cls['justify-between'],
  center: cls['justify-center'],
  end: cls['justify-end'],
  start: cls['justify-start'],
};

export const alignPos: Record<AlignType, string> = {
  center: cls['align-center'],
  end: cls['align-end'],
  start: cls['align-start'],
  stretch: cls['align-stretch'],
};

export const flexDirection: Record<DirectionType, string> = {
  column: cls.column,
  row: cls.row,
};
