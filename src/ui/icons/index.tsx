import { type ComponentProps } from "react";
import clsx from "clsx";

import IconAdd from "./add.svg?react";
import IconAddPhoto from "./add-photo.svg?react";
import IconApple from "./apple.svg?react";
import IconArrowDown from "./arrow-down.svg?react";
import IconArrowLeft from "./arrow-left.svg?react";
import IconArrowRight from "./arrow-right.svg?react";
import IconArrowUp from "./arrow-up.svg?react";
import IconCheck from "./check.svg?react";
import IconChevronDown from "./chevron-down.svg?react";
import IconChevronLeft from "./chevron-left.svg?react";
import IconChevronRight from "./chevron-right.svg?react";
import IconChevronUp from "./chevron-up.svg?react";
import IconClose from "./close.svg?react";
import IconCopy from "./copy.svg?react";
import IconDelete from "./delete.svg?react";
import IconDice from "./dice.svg?react";
import IconDrag from "./drag.svg?react";
import IconExpand from "./expand.svg?react";
import IconGoogle from "./google.svg?react";
import IconInstagram from "./instagram.svg?react";
import IconRedo from "./redo.svg?react";
import IconRemove from "./remove.svg?react";
import IconSettings from "./settings.svg?react";
import IconTelegram from "./telegram.svg?react";
import IconTiktok from "./tiktok.svg?react";
import IconTuneH from "./tune-h.svg?react";
import IconUndo from "./undo.svg?react";
import IconYoutube from "./youtube.svg?react";

// Library

export const icons = {
  add: IconAdd,
  addPhoto: IconAddPhoto,
  apple: IconApple,
  arrowDown: IconArrowDown,
  arrowLeft: IconArrowLeft,
  arrowRight: IconArrowRight,
  arrowUp: IconArrowUp,
  check: IconCheck,
  chevronDown: IconChevronDown,
  chevronLeft: IconChevronLeft,
  chevronRight: IconChevronRight,
  chevronUp: IconChevronUp,
  close: IconClose,
  copy: IconCopy,
  delete: IconDelete,
  dice: IconDice,
  drag: IconDrag,
  expand: IconExpand,
  google: IconGoogle,
  instagram: IconInstagram,
  redo: IconRedo,
  remove: IconRemove,
  settings: IconSettings,
  telegram: IconTelegram,
  tiktok: IconTiktok,
  tuneH: IconTuneH,
  undo: IconUndo,
  youtube: IconYoutube,
} as const;

export type IconName = keyof typeof icons;

// Component

type IconProps = ComponentProps<"div"> & {
  name: IconName;
};

const Icon = ({ name, className, ...props }: IconProps) => {
  const Svg = icons[name];

  return (
    <div className={clsx("icon-wrapper", className)} {...props}>
      <Svg className="icon" aria-hidden="true" />
    </div>
  );
};

export default Icon;
