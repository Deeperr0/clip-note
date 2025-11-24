export const isChromeExtension =
  typeof chrome !== "undefined" && !!chrome.storage?.sync;
