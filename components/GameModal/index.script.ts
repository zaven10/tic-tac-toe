export interface IGameModalProps {
  show: boolean;
  title: string;
  text: string;
  promoCode?: string;
  copySuccess: boolean;
  copyStatus: string;
  copyLock: boolean;
}

export interface IEmits {
  (e: "onCopy"): void;
  (e: "onPlay"): void;
  (e: "onClose"): void;
}
