let toastRef = null;

export const setToastRef = (ref) => {
  toastRef = ref;
};

export const showToast = (message, type = 'info', duration = 400, reset = false) => {
  if (!message) {
    return;
  }

  const instance = toastRef?.current;
  if (!instance) {
    return;
  }

  if (reset) {
    instance.hide(() => instance.show(message, type, duration));
    return;
  }

  instance.show(message, type, duration);
};

export const hideToast = () => {
  toastRef?.current?.hide();
};

export const clearToastRef = () => {
  toastRef = null;
};
