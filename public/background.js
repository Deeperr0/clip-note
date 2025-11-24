chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "clipNote",
    title: "Save to ClipNote",
    contexts: ["selection"],
  });
});

chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  if (info.menuItemId !== "clipNote") return;
  if (!info.selectionText || !tab) return;

  const note = {
    id: crypto.randomUUID(),
    text: info.selectionText,
    pageTitle: tab.title || "",
    url: tab.url || "",
    createdAt: new Date().toISOString(),
  };
  const { notes = [] } = await chrome.storage.sync.get("notes");

  await chrome.storage.sync.set({ notes: [note, ...notes] });

  try {
    await chrome.action.openPopup();
  } catch (e) {
    console.warn("Could not open popup:", e);
  }
});
