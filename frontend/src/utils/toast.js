// Any page can call showToast("Group created"). The <Toaster /> in the layout
// listens for this browser event and shows the message for a few seconds.
export const showToast = (message) => window.dispatchEvent(new CustomEvent("toast", { detail: message }));
