import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient'; // ajuste o caminho se necessário

export function ProcedurePhotoUpload({ userId, currentUrl, onUploaded }) {
  const [previewUrl, setPreviewUrl] = useState(currentUrl || '');
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setPreviewUrl(currentUrl || '');
  }, [currentUrl]);

  useEffect(() => {
    return () => {
      if (previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  async function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    setErrorMsg('');

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Escolha apenas um arquivo de imagem (JPG, PNG ou WEBP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('A imagem precisa ter no máximo 5 MB.');
      return;
    }

    const localPreview = URL.createObjectURL(file);
    setPreviewUrl(localPreview);
    setUploading(true);

    try {
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const path = `${userId}/${crypto.randomUUID()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('procedure-images')
        .upload(path, file, {
          cacheControl: '3600',
          upsert: false,
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('procedure-images')
        .getPublicUrl(path);

      onUploaded(data.publicUrl);
    } catch (err) {
      setErrorMsg(err.message || 'Não foi possível enviar a foto.');
      setPreviewUrl(currentUrl || '');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium">
        Foto de demonstração
      </label>

      <input
        type="file"
        accept="image/*"
        disabled={uploading}
        onChange={handleFileChange}
      />

      {uploading && <p className="text-sm">Enviando foto...</p>}
      {errorMsg && <p className="text-sm text-red-600">{errorMsg}</p>}

      {previewUrl && (
        <img
          src={previewUrl}
          alt="Prévia do procedimento"
          className="h-32 w-32 rounded-lg object-cover"
        />
      )}
    </div>
  );
}