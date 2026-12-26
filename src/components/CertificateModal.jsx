import { useEffect, useState } from 'react';
import { X, Download, ExternalLink, FileText, FolderOpen } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

function isImageFile(path = '') {
  return /\.(png|jpe?g|webp|gif)$/i.test(path);
}

function isPdfFile(path = '') {
  return /\.pdf$/i.test(path);
}

export function CertificateModal({ certificate, onClose }) {
  const [imgError, setImgError] = useState(false);
  const [pdfAvailable, setPdfAvailable] = useState(null);

  useEffect(() => {
    setImgError(false);
    setPdfAvailable(null);

    if (!certificate?.file || !isPdfFile(certificate.file)) return;

    let cancelled = false;
    fetch(certificate.file, { method: 'HEAD' })
      .then((res) => {
        if (!cancelled) {
          const contentType = res.headers.get('content-type') || '';
          setPdfAvailable(res.ok && contentType.includes('pdf'));
        }
      })
      .catch(() => {
        if (!cancelled) setPdfAvailable(false);
      });

    return () => {
      cancelled = true;
    };
  }, [certificate]);

  useEffect(() => {
    if (!certificate) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [certificate, onClose]);

  const filePath = certificate?.file || '';
  const showImage = filePath && isImageFile(filePath) && !imgError;
  const showPdf = filePath && isPdfFile(filePath) && pdfAvailable === true;
  const isCheckingPdf = filePath && isPdfFile(filePath) && pdfAvailable === null;

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.76)', backdropFilter: 'blur(6px)' }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.985 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            className="w-full max-w-4xl overflow-hidden rounded-xl"
            style={{
              backgroundColor: 'var(--bg)',
              border: '1px solid var(--border-strong)',
              boxShadow: 'var(--shadow-soft)',
            }}
          >
            {/* Header */}
            <div
              className="flex items-start justify-between gap-4 border-b px-6 py-4"
              style={{ borderColor: 'var(--border)' }}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em]">
                  <span style={{ color: 'var(--accent)' }}>{certificate.category}</span>
                  {certificate.date && (
                    <>
                      <span style={{ color: 'var(--border-strong)' }}>·</span>
                      <span style={{ color: 'var(--text-muted)' }}>{certificate.date}</span>
                    </>
                  )}
                </div>
                <h3
                  id="cert-modal-title"
                  className="mt-1 text-xl font-semibold tracking-[-0.02em]"
                  style={{ color: 'var(--text)' }}
                >
                  {certificate.title}
                </h3>
                <p className="mt-0.5 text-[13.5px]" style={{ color: 'var(--text-secondary)' }}>
                  {certificate.issuer}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md cursor-pointer"
                style={{
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--surface)',
                  color: 'var(--text)',
                }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Preview Area */}
            <div
              className="flex min-h-[320px] max-h-[62vh] items-center justify-center overflow-auto p-4 sm:p-6"
              style={{ backgroundColor: 'var(--bg-secondary)' }}
            >
              {showImage && (
                <img
                  src={filePath}
                  alt={`${certificate.title} certificate from ${certificate.issuer}`}
                  onError={() => setImgError(true)}
                  className="max-h-[56vh] w-auto rounded-md object-contain"
                  style={{ border: '1px solid var(--border)' }}
                />
              )}

              {isCheckingPdf && (
                <p className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
                  Checking certificate document…
                </p>
              )}

              {showPdf && (
                <iframe
                  src={filePath}
                  title={`${certificate.title} PDF preview`}
                  className="h-[56vh] w-full rounded-md bg-white"
                  style={{ border: '1px solid var(--border)' }}
                />
              )}

              {!showImage && !showPdf && !isCheckingPdf && (
                <div
                  className="max-w-md rounded-lg p-6 text-center"
                  style={{
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div
                    className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-md"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                    }}
                  >
                    <FolderOpen className="h-5 w-5" />
                  </div>
                  <h4 className="text-[15px] font-medium" style={{ color: 'var(--text)' }}>
                    Certificate file ready to attach
                  </h4>
                  <p
                    className="mt-2 text-[13px] leading-[1.6]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    Drop the certificate image (PNG, JPG, JPEG, or WebP) into the folder below and it will render here automatically:
                  </p>
                  <code
                    className="mt-3 block break-all rounded px-3 py-2 font-mono text-[11.5px]"
                    style={{
                      backgroundColor: 'var(--bg)',
                      border: '1px solid var(--border)',
                      color: 'var(--accent)',
                    }}
                  >
                    public{filePath}
                  </code>
                </div>
              )}
            </div>

            {/* Metadata & Actions */}
            <div
              className="flex flex-wrap items-center justify-between gap-4 border-t px-6 py-4"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[12.5px]">
                {certificate.credentialId ? (
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Credential ID:{' '}
                    <span className="font-mono" style={{ color: 'var(--text)' }}>
                      {certificate.credentialId}
                    </span>
                  </span>
                ) : (
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {certificate.summary}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                {certificate.verificationUrl && (
                  <a
                    href={certificate.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[12.5px] font-medium"
                    style={{
                      border: '1px solid var(--border-strong)',
                      color: 'var(--text)',
                    }}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Verify
                  </a>
                )}

                {(showImage || showPdf) && (
                  <a
                    href={filePath}
                    target="_blank"
                    rel="noreferrer"
                    download
                    className="inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[12.5px] font-medium"
                    style={{
                      backgroundColor: 'var(--btn-primary-bg)',
                      color: 'var(--btn-primary-text)',
                    }}
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download / Open
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
