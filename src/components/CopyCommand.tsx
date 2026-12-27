import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyCommandProps {
  command: string;
}

export function CopyCommand({ command }: CopyCommandProps) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failures on restricted contexts
    }
  };

  return (
    <div className="raw-cmd">
      <code>{command}</code>
      <button type="button" className="raw-cmd-btn" onClick={onCopy}>
        {copied ? <Check size={12} /> : <Copy size={12} />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}
