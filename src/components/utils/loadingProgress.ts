export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;
  let rafId: number | null = null;
  let isCompleting = false;

  const startTime = performance.now();
  const rampDuration = 900;
  const maxPreloadPercent = 92;

  const updatePercent = (next: number) => {
    const clamped = Math.max(percent, Math.min(100, Math.round(next)));
    if (clamped !== percent) {
      percent = clamped;
      setLoading(percent);
    }
  };

  const tick = (now: number) => {
    if (isCompleting) return;
    const elapsed = now - startTime;
    const t = Math.min(1, elapsed / rampDuration);
    const eased = 1 - Math.pow(1 - t, 3);
    updatePercent(eased * maxPreloadPercent);

    if (t < 1) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  };

  setLoading(0);
  rafId = requestAnimationFrame(tick);

  function clear() {
    isCompleting = true;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    percent = 100;
    setLoading(100);
  }

  function loaded() {
    isCompleting = true;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    const from = percent;
    if (from >= 100) {
      setLoading(100);
      return Promise.resolve(100);
    }

    return new Promise<number>((resolve) => {
      const finishStart = performance.now();
      const finishDuration = 220;

      const stepFinish = (now: number) => {
        const t = Math.min(1, (now - finishStart) / finishDuration);
        const eased = 1 - Math.pow(1 - t, 2);
        updatePercent(from + (100 - from) * eased);

        if (t < 1) {
          rafId = requestAnimationFrame(stepFinish);
        } else {
          rafId = null;
          percent = 100;
          setLoading(100);
          resolve(100);
        }
      };

      rafId = requestAnimationFrame(stepFinish);
    });
  }

  return { loaded, percent, clear };
};
