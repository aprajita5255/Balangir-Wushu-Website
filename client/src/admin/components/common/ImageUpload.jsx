import { useState, useCallback } from 'react';

export function ImageUpload({ value, alt, onChange, accept = 'image/jpeg,image/png,image/webp' }) {
  const [preview, setPreview] = useState(value || null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);
  const [altText, setAltText] = useState(alt || '');

  const handleFileChange = useCallback(
    async (e) => {
      const MAX_SIZE = 5 * 1024 * 1024;
      const selectedFile = e.target.files?.[0];
      if (!selectedFile) return;

      const allowed = ['image/jpeg', 'image/png', 'image/webp'];
      if (!allowed.includes(selectedFile.type)) {
        setError('Only JPG, PNG, and WEBP images are allowed');
        return;
      }

      if (selectedFile.size > MAX_SIZE) {
        setError('Image size must not exceed 5 MB');
        return;
      }

      setError(null);

      const url = URL.createObjectURL(selectedFile);
      setPreview(url);

      const formData = new FormData();
      formData.append('image', selectedFile);
      if (altText) formData.append('alt', altText);

      setUploading(true);
      setProgress(0);

      try {
        const res = await fetch('/api/admin/upload/upload', {
          method: 'POST',
          credentials: 'include',
          body: formData,
        });

        if (!res.ok) {
          const payload = await res.json().catch(() => ({}));
          throw new Error(payload.message || 'Upload failed');
        }

        const data = await res.json();
        setPreview(data.data.url);
        onChange(data.data.url, data.data.publicId, data.data.alt || altText);
      } catch (err) {
        setError(err.message || 'Upload failed');
      } finally {
        setUploading(false);
        setProgress(0);
      }
    },
    [altText, onChange]
  );

  const handleRemove = useCallback(() => {
    setPreview(null);
    setError(null);
    onChange(null, null, '');
  }, [onChange]);

  const handleAltChange = useCallback((e) => {
    setAltText(e.target.value);
  }, []);

  return (
    <div className="flex flex-col gap-3">
      <label className="text-label-md text-dark-on-surface">Image</label>

      {error && (
        <div className="rounded-sm border border-error/50 bg-error/10 p-3 text-body-sm text-error">
          {error}
        </div>
      )}

      <div className="relative group">
        <button
          type="button"
          onClick={() => document.getElementById('image-upload-input').click()}
          disabled={uploading}
          className={`w-full h-48 rounded-sm border-2 border-dashed flex items-center justify-center gap-2 transition-colors duration-state-change ${
            uploading
              ? 'border-primary bg-primary/5 text-primary'
              : preview
                ? 'border-dark-outline bg-dark-surface text-dark-on-surface-variant hover:border-primary'
                : 'border-dark-outline bg-dark-surface text-dark-on-surface-variant hover:border-primary'
          }`}
        >
          <span className="material-symbols-outlined text-xl">
            {uploading ? 'hourglass_empty' : 'cloud_upload'}
          </span>
          {uploading ? (
            <span className="text-label-md">Uploading {progress}%…</span>
          ) : preview ? (
            <span className="text-label-md">Change image</span>
          ) : (
            <span className="text-label-md">Upload image</span>
          )}
        </button>

        {preview && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-state-change">
            <button
              type="button"
              onClick={handleRemove}
              className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center text-xs shadow-lg"
              aria-label="Remove image"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          </div>
        )}

        <input
          id="image-upload-input"
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {preview && (
        <div className="flex items-center justify-center">
          <img
            src={preview}
            alt="Preview"
            className="max-w-full max-h-48 rounded-sm border border-dark-outline object-cover"
          />
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="image-alt" className="text-label-md text-dark-on-surface">
          Alt Text
        </label>
        <input
          id="image-alt"
          type="text"
          value={altText}
          onChange={handleAltChange}
          className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
          placeholder="Describe the image for accessibility"
        />
      </div>
    </div>
  );
}
