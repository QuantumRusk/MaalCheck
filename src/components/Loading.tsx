import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

type LoadingProps = {
  onComplete: () => void;
};

const FADE_DURATION_MS = 700;
const PROGRESS_STEPS = 10;

function Loading({ onComplete }: LoadingProps) {
  const { t } = useTranslation();
  const [durationMs] = useState(
    () => 2000 + Math.floor(Math.random() * 2001),
  );
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    let currentStep = 0;
    let fadeTimer: number | undefined;
    const progressTimer = window.setInterval(() => {
      currentStep += 1;
      setProgress(Math.min((currentStep / PROGRESS_STEPS) * 100, 100));
    }, durationMs / PROGRESS_STEPS);
    const loadingTimer = window.setTimeout(() => {
      window.clearInterval(progressTimer);
      setProgress(100);
      setIsFadingOut(true);
      fadeTimer = window.setTimeout(onComplete, FADE_DURATION_MS);
    }, durationMs);

    return () => {
      window.clearInterval(progressTimer);
      window.clearTimeout(loadingTimer);
      if (fadeTimer !== undefined) {
        window.clearTimeout(fadeTimer);
      }
    };
  }, [durationMs, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-100 flex min-h-screen items-center justify-center bg-white px-6 text-center transition-opacity duration-700 ease-out ${
        isFadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{ color: '#000', fontFamily: 'system-ui, sans-serif' }}
    >
      <div className="w-full max-w-md">
        <h1
          className="m-0 text-3xl font-normal tracking-normal"
          style={{ color: '#000', fontFamily: 'system-ui, sans-serif' }}
        >
          {t('app.loadingGreeting', { name: 'Raju Bhaiya' })}
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          {t('app.loadingNote')}
        </p>
        <div
          aria-label={t('app.loading')}
          aria-valuemax={100}
          aria-valuemin={0}
          aria-valuenow={progress}
          className="mx-auto mt-6 h-2 w-full max-w-xs overflow-hidden bg-gray-200"
          role="progressbar"
        >
          <div
            className="h-full bg-green-600"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export default Loading;