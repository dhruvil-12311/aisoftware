'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  UploadCloud, 
  FileText, 
  Download, 
  Trash2, 
  CheckCircle2, 
  AlertCircle,
  FileSpreadsheet,
  Image as ImageIcon
} from 'lucide-react';

export default function UploadsPage() {
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const fetchFiles = async () => {
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/uploads/list`);
      const data = await response.json();
      if (data.success) {
        setFiles(data.files);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
  }, []);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      await uploadFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await uploadFile(e.target.files[0]);
    }
  };

  const uploadFile = async (file: File) => {
    setUploading(true);
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/uploads`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || 'Failed to upload file');
      }

      setSuccess('File uploaded successfully!');
      fetchFiles();
    } catch (err: any) {
      setError(err.message || 'File upload failed');
    } finally {
      setUploading(false);
    }
  };

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getFileIcon = (mime: string) => {
    if (mime.includes('image')) return <ImageIcon className="text-blue-400" size={20} />;
    if (mime.includes('sheet') || mime.includes('csv') || mime.includes('excel')) return <FileSpreadsheet className="text-green-400" size={20} />;
    return <FileText className="text-purple-400" size={20} />;
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">File Vault</h1>
        <p className="text-gray-400 text-sm mt-1">Upload and download images, CSV, Excel or PDF files securely</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Container */}
        <div className="space-y-4">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Upload Resource</h3>
          
          <div 
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            className={`glass-card p-8 rounded-2xl border-2 border-dashed transition-all text-center flex flex-col items-center justify-center min-h-[250px] relative ${
              dragActive ? 'border-blue-500 bg-blue-500/5' : 'border-white/10 hover:border-white/20'
            }`}
          >
            <input 
              type="file" 
              id="file-upload" 
              className="absolute inset-0 opacity-0 cursor-pointer"
              onChange={handleFileChange}
              accept=".jpg,.jpeg,.png,.gif,.webp,.pdf,.csv,.xls,.xlsx"
            />
            
            {uploading ? (
              <div className="space-y-3">
                <div className="w-10 h-10 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
                <p className="text-sm text-gray-400">Uploading and saving binary payload to database...</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-4 bg-white/5 border border-white/10 rounded-full w-14 h-14 flex items-center justify-center mx-auto text-gray-400">
                  <UploadCloud size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Drag & drop your file here</p>
                  <p className="text-xs text-gray-400 mt-1">Or click to select a file from local explorer</p>
                </div>
                <p className="text-[10px] text-gray-500">
                  Supported formats: Images, PDF, CSV, Excel (Max 5MB)
                </p>
              </div>
            )}
          </div>

          {/* Feedback toasts */}
          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
              <AlertCircle size={16} />
              {error}
            </div>
          )}
          {success && (
            <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm flex items-center gap-2">
              <CheckCircle2 size={16} />
              {success}
            </div>
          )}
        </div>

        {/* Files List Table */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wider">Vault Files</h3>

          <div className="glass-card rounded-2xl border border-white/5 overflow-hidden">
            {loading ? (
              <div className="p-12 text-center">
                <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" />
              </div>
            ) : files.length === 0 ? (
              <div className="p-12 text-center text-gray-500 text-sm space-y-2">
                <FileText className="mx-auto opacity-50" size={32} />
                <p>No files uploaded yet.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/5 text-gray-400 text-xs">
                      <th className="p-4 font-semibold">Name</th>
                      <th className="p-4 font-semibold">Mime Type</th>
                      <th className="p-4 font-semibold">Size</th>
                      <th className="p-4 font-semibold">Uploaded At</th>
                      <th className="p-4 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {files.map((file) => (
                      <tr key={file.id} className="hover:bg-white/5 transition-colors">
                        <td className="p-4 flex items-center gap-3">
                          {getFileIcon(file.mimeType)}
                          <span className="font-medium text-white truncate max-w-[150px]">{file.fileName}</span>
                        </td>
                        <td className="p-4 text-gray-400 font-mono text-xs">{file.mimeType}</td>
                        <td className="p-4 text-gray-400">{formatBytes(file.fileSize)}</td>
                        <td className="p-4 text-gray-400">{new Date(file.createdAt).toLocaleDateString()}</td>
                        <td className="p-4 text-right">
                          <a 
                            href={`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/uploads/${file.id}`}
                            download
                            className="inline-flex items-center gap-1.5 p-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 rounded-lg text-xs font-semibold transition-all"
                          >
                            <Download size={14} /> Download
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
