// src/types/global.d.ts
/// <reference types="vite/client" />
// Поддержка CSS Modules (.module.scss)
declare module '*.module.scss' {
  const classes: { [key: string]: string };
  export default classes;
}

// (Опционально) Поддержка обычных .scss без module
declare module '*.scss' {
  const content: { [key: string]: string };
  export default content;
}
