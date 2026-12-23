/** window.MP：MARGIN PROTOCOL 元件的行為。元件本身是 HTML 加 class，不綁框架。 */
export interface DialogProps {
  /** 關閉後焦點回到哪裡。預設是打開前的焦點；iPhone 上請明確給按鈕。 */
  opener?: HTMLElement;
  /** 回傳 false 就不關。表單有還沒存的內容時用。 */
  canClose?: () => boolean;
}
export interface ToastProps {
  /** 圖示名稱，例如 "check"、"alert"。 */
  icon?: string;
  /** 右邊按鈕的字，例如「復原」。有按鈕時停 8 秒，沒有時停 4 秒。 */
  action?: string;
  onAction?: () => void;
  /** "danger" 會立刻念出來；有按鈕時不會自己消失。 */
  tone?: 'danger';
  /** 自訂停留時間（毫秒）。 */
  ms?: number;
}
export interface ButtonProps {
  /** 處理中要顯示的字。不給就保留原本的字。 */
  busy?: string;
  /** 完成後顯示 1.6 秒的字，預設「完成」。 */
  done?: string;
}
export interface RevealProps {
  /** 門板打開的那一刻呼叫，可以在這裡念出結果。 */
  onOpen?: (el: HTMLElement) => void;
}
export interface MP {
  dialog(el: HTMLDialogElement, options?: DialogProps): HTMLDialogElement;
  toast(message: string, options?: ToastProps): () => void;
  busy<T>(btn: HTMLButtonElement, work: Promise<T> | (() => Promise<T>), options?: ButtonProps): Promise<T>;
  reveal(btn: HTMLButtonElement, options?: RevealProps): void;
  center(scroller: HTMLElement): void;
  calm(): boolean;
}
declare global { interface Window { MP: MP } }
