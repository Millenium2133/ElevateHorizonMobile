let errorSoundHandler = null;

export function registerErrorSound(handler) {
  errorSoundHandler = typeof handler === 'function' ? handler : null;
  return () => {
    if (errorSoundHandler === handler) errorSoundHandler = null;
  };
}

export function playErrorSound() {
  if (errorSoundHandler) errorSoundHandler();
}
