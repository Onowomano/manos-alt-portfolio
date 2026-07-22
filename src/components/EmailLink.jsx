import { useEffect, useRef, useState } from "react";
import { Copy, Check } from "lucide-react";

const EMAIL = "milueziogbaudu@gmail.com";

function EmailLink() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 3000);
  };

  return (
    <span className={`email-wrap${copied ? " is-copied" : ""}`}>
      <a href={`mailto:${EMAIL}`} className="email-link">
        <span className="email-link__reveal">
          <span className="email-link__label email-link__label--short">
            email
          </span>
          <span className="email-link__clip">
            <span className="email-link__label email-link__label--full">
              {EMAIL}
            </span>
            <span className="email-link__label email-link__label--copied">
              copied
            </span>
          </span>
        </span>
      </a>
      <button
        type="button"
        className="email-copy"
        onClick={handleCopy}
        aria-label={copied ? "Email address copied" : "Copy email address"}
      >
        {copied ? (
          <Check size={14} aria-hidden="true" />
        ) : (
          <Copy size={14} aria-hidden="true" />
        )}
      </button>
    </span>
  );
}

export default EmailLink;
