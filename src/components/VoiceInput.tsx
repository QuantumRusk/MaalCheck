
import { Mic, Keyboard, Lightbulb } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface VoiceInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  sampleText?: string;
}

function VoiceInput({
  label,
  value,
  onChange,
  placeholder,
  sampleText,
}: VoiceInputProps) {
  const { t } = useTranslation();

  return (
    <div className="w-full space-y-3">
      <label className="block text-base font-semibold text-slate-900">
        {label}
      </label>

      <div className="rounded-xl border-2 border-emerald-200 bg-white p-3 transition focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-100">
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-emerald-800">
          <Mic className="h-5 w-5" />
          <span>{t('voice.title')}</span>
        </div>

        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder ?? t('voice.placeholder')}
          rows={4}
          className="w-full resize-y bg-transparent p-2 text-base leading-7 text-slate-900 outline-none placeholder:text-slate-400"
        />

        <div className="flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <Keyboard className="h-4 w-4" />
          <span>{t('voice.inputInstruction')}</span>
        </div>
      </div>

      <p className="text-xs leading-5 text-slate-600">
        {t('voice.externalNotice')}
      </p>
      <p className="text-xs leading-5 text-amber-800">
        {t('voice.supportNotice')}
      </p>

      {sampleText && (
        <>
          <button
            type="button"
            onClick={() => onChange(sampleText)}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-amber-50 px-3 py-2 text-sm font-medium text-amber-900 hover:bg-amber-100"
          >
            <Lightbulb className="h-4 w-4" />
            {t('voice.sampleButton')}
          </button>
          <p className="text-xs text-slate-500">{t('voice.sampleNote')}</p>
        </>
      )}
    </div>
  );
}

export default VoiceInput;
