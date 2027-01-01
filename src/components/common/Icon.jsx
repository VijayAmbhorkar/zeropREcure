import {
  BsArrowCounterclockwise,
  BsArrowDown,
  BsArrowDownShort,
  BsArrowRepeat,
  BsArrowRight,
  BsArrowRightShort,
  BsAward,
  BsBank2,
  BsBoxSeam,
  BsCheck2,
  BsCheckCircle,
  BsCheckCircleFill,
  BsCheckLg,
  BsChevronDown,
  BsClipboard2Check,
  BsCpu,
  BsDownload,
  BsFileEarmarkCheckFill,
  BsFillBandaidFill,
  BsGeoAltFill,
  BsGearWideConnected,
  BsHandIndexThumb,
  BsImage,
  BsInfoCircleFill,
  BsLeafFill,
  BsLightbulbFill,
  BsList,
  BsPatchCheckFill,
  BsPlayFill,
  BsQrCode,
  BsQrCodeScan,
  BsRecycle,
  BsShieldCheck,
  BsStars,
  BsTrash3,
  BsTruck,
  BsUpcScan,
  BsX,
  BsXLg,
  BsXCircleFill,
} from "react-icons/bs";

const ICONS = {
  "arrow-counterclockwise": BsArrowCounterclockwise,
  "arrow-down": BsArrowDown,
  "arrow-down-short": BsArrowDownShort,
  "arrow-repeat": BsArrowRepeat,
  "arrow-right": BsArrowRight,
  "arrow-right-short": BsArrowRightShort,
  award: BsAward,
  bank: BsBank2,
  bandage: BsFillBandaidFill,
  box: BsBoxSeam,
  "check-2": BsCheck2,
  "check-circle": BsCheckCircle,
  "check-circle-fill": BsCheckCircleFill,
  check: BsCheckLg,
  "chevron-down": BsChevronDown,
  "clipboard-check": BsClipboard2Check,
  cpu: BsCpu,
  download: BsDownload,
  "file-check": BsFileEarmarkCheckFill,
  location: BsGeoAltFill,
  gear: BsGearWideConnected,
  hand: BsHandIndexThumb,
  image: BsImage,
  info: BsInfoCircleFill,
  leaf: BsLeafFill,
  lightbulb: BsLightbulbFill,
  menu: BsList,
  "patch-check": BsPatchCheckFill,
  play: BsPlayFill,
  qr: BsQrCode,
  "qr-code": BsQrCode,
  "qr-scan": BsQrCodeScan,
  recycle: BsRecycle,
  "shield-check": BsShieldCheck,
  stars: BsStars,
  trash: BsTrash3,
  truck: BsTruck,
  "upc-scan": BsUpcScan,
  cross: BsX,
  close: BsXLg,
  "cross-circle-fill": BsXCircleFill,
};

export default function Icon({ name, className = "", ...props }) {
  const IconComponent = ICONS[name];
  if (!IconComponent) {
    throw new Error(`Unknown pREcure icon: ${name}`);
  }

  return (
    <IconComponent
      className={`react-icon react-icon--${name} ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}
