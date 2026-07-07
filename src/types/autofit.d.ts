declare module 'autofit.js' {
  interface AutofitOptions {
    dw: number;
    dh: number;
    el: string;
    resize?: boolean;
  }

  const autofit: {
    init(options: AutofitOptions): void;
    off(): void;
  };

  export default autofit;
}
