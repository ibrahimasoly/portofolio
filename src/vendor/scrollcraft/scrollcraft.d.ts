export {};

declare global {
  interface ScrollCraftInstance {
    layout(): void;
    destroy(): void;
  }

  interface Window {
    ScrollCraft?: { mount(root: Element): ScrollCraftInstance };
  }
}
