import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileCode2,
  MapPin,
  Phone,
  Send,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import { PROJECT_TYPES, SITE_INFO } from '../data/siteContent';

const ACCEPTED_EXTENSIONS = ['.dxf', '.dwg', '.pdf', '.jpg', '.jpeg', '.png'];
const MAX_FILE_BYTES = 25 * 1024 * 1024; // 25MB

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function QuotePage() {
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type');
  const defaultProjectType = PROJECT_TYPES.includes(initialType)
    ? initialType
    : PROJECT_TYPES[0];

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    projectType: defaultProjectType,
    description: '',
  });
  const [files, setFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedQuote, setSubmittedQuote] = useState(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (initialType && PROJECT_TYPES.includes(initialType)) {
      setFormData((prev) => ({ ...prev, projectType: initialType }));
    }
  }, [initialType]);

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const validateAndAddFiles = (incomingList) => {
    const incoming = Array.from(incomingList || []);
    if (!incoming.length) return;

    const validFiles = [];
    for (const file of incoming) {
      const lower = file.name.toLowerCase();
      const hasValidExt = ACCEPTED_EXTENSIONS.some((ext) => lower.endsWith(ext));
      if (!hasValidExt) {
        setErrorMsg(
          `Unsupported file "${file.name}". Allowed formats: .DXF, .DWG, .PDF, .JPG, .PNG.`
        );
        return;
      }
      if (file.size > MAX_FILE_BYTES) {
        setErrorMsg(`"${file.name}" exceeds the 25MB per-file upload limit.`);
        return;
      }
      validFiles.push(file);
    }

    setErrorMsg('');
    setFiles((prev) => {
      const existingNames = new Set(prev.map((f) => `${f.name}-${f.size}`));
      const uniqueNew = validFiles.filter(
        (f) => !existingNames.has(`${f.name}-${f.size}`)
      );
      return [...prev, ...uniqueNew];
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    validateAndAddFiles(e.dataTransfer.files);
  };

  const removeFile = (index) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMsg('Please complete your Name/Company, Email Address, and Phone Number.');
      return;
    }
    if (!formData.description.trim()) {
      setErrorMsg('Please include a project description and key dimensions.');
      return;
    }

    const referenceId = `MM-${new Date().getFullYear()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    setSubmittedQuote({
      referenceId,
      ...formData,
      attachedFiles: files.map((f) => ({ name: f.name, size: formatBytes(f.size) })),
      submittedAt: new Date().toLocaleString(),
    });
    setErrorMsg('');
  };

  const handleReset = () => {
    setSubmittedQuote(null);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      projectType: defaultProjectType,
      description: '',
    });
    setFiles([]);
    setErrorMsg('');
  };

  return (
    <div className="flex flex-col">
      {/* Page Header */}
      <section className="border-b border-zinc-800 bg-[#0D1014] bg-blueprint-grid py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-orange-500/10 border border-orange-500/30 font-mono text-xs font-semibold uppercase tracking-widest text-orange-400">
              <span>Quote Request &amp; Project Inquiry</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-white leading-[1.05]">
              Request a Custom Quote
            </h1>
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
              Let&apos;s Bring Your Blueprint to Life. Fill out the details below to
              receive a custom quote within 24-48 business hours.
            </p>
          </div>
        </div>
      </section>

      {/* Main 2-Column Quote Layout */}
      <section className="py-14 sm:py-20 bg-[#0B0D10]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Quote Form or Confirmation Card */}
            <div className="lg:col-span-8">
              {submittedQuote ? (
                <div className="rounded-xl border border-emerald-500/40 bg-[#13171E] p-7 sm:p-10 space-y-6 shadow-2xl">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
                      <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
                        Blueprint Logged • {submittedQuote.referenceId}
                      </span>
                      <h2 className="font-display text-3xl font-bold uppercase text-white">
                        Quote Request Received
                      </h2>
                      <p className="text-sm sm:text-base text-zinc-300">
                        Thanks, <strong className="text-white">{submittedQuote.fullName}</strong>.
                        Our shop team will review your specs and follow up within 24–48
                        business hours.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-zinc-800 bg-[#0D1014] p-5 space-y-3 text-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <span className="font-mono text-xs text-zinc-500 uppercase block">
                          Project Type
                        </span>
                        <span className="text-zinc-200 font-medium">
                          {submittedQuote.projectType}
                        </span>
                      </div>
                      <div>
                        <span className="font-mono text-xs text-zinc-500 uppercase block">
                          Contact
                        </span>
                        <span className="text-zinc-200 font-medium">
                          {submittedQuote.email} • {submittedQuote.phone}
                        </span>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-zinc-800/80">
                      <span className="font-mono text-xs text-zinc-500 uppercase block mb-1">
                        Project Description &amp; Dimensions
                      </span>
                      <p className="text-zinc-300 whitespace-pre-line">
                        {submittedQuote.description}
                      </p>
                    </div>
                    {submittedQuote.attachedFiles.length > 0 && (
                      <div className="pt-2 border-t border-zinc-800/80">
                        <span className="font-mono text-xs text-zinc-500 uppercase block mb-2">
                          Attached CAD / Sketch Files
                        </span>
                        <ul className="flex flex-wrap gap-2">
                          {submittedQuote.attachedFiles.map((file) => (
                            <li
                              key={file.name}
                              className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-zinc-900 border border-zinc-700 text-xs font-mono text-zinc-200"
                            >
                              <FileCode2 className="w-3.5 h-3.5 text-orange-400" />
                              <span>{file.name}</span>
                              <span className="text-zinc-500">({file.size})</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 rounded-md bg-orange-500 hover:bg-orange-400 text-zinc-950 font-bold text-sm tracking-wide transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-xl border border-zinc-800 bg-[#13171E] p-6 sm:p-9 space-y-6 shadow-2xl"
                >
                  {errorMsg && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 rounded-md bg-red-500/10 border border-red-500/40 text-red-200 text-sm"
                    >
                      <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  {/* 1. Full Name / Company Name */}
                  <div className="space-y-2">
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-medium text-zinc-200"
                    >
                      Full Name / Company Name <span className="text-orange-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleFieldChange}
                      placeholder="e.g., Jordan Vance / Trail & Fleet"
                      className="w-full rounded-md border border-zinc-700 bg-[#0B0D10] px-4 py-3 text-sm sm:text-base text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                  </div>

                  {/* 2. Email Address & Phone Number */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-zinc-200"
                      >
                        Email Address <span className="text-orange-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleFieldChange}
                        placeholder="you@company.com"
                        className="w-full rounded-md border border-zinc-700 bg-[#0B0D10] px-4 py-3 text-sm sm:text-base text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-zinc-200"
                      >
                        Phone Number <span className="text-orange-500">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleFieldChange}
                        placeholder="(919) 555-0199"
                        className="w-full rounded-md border border-zinc-700 bg-[#0B0D10] px-4 py-3 text-sm sm:text-base text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                      />
                    </div>
                  </div>

                  {/* 3. Project Type */}
                  <div className="space-y-2">
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-medium text-zinc-200"
                    >
                      Project Type <span className="text-orange-500">*</span>
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      value={formData.projectType}
                      onChange={handleFieldChange}
                      className="w-full rounded-md border border-zinc-700 bg-[#0B0D10] px-4 py-3 text-sm sm:text-base text-white focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-[#0B0D10]">
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* 4. Detailed Project Description & Dimensions */}
                  <div className="space-y-2">
                    <label
                      htmlFor="description"
                      className="block text-sm font-medium text-zinc-200"
                    >
                      Detailed Project Description &amp; Dimensions{' '}
                      <span className="text-orange-500">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={5}
                      required
                      value={formData.description}
                      onChange={handleFieldChange}
                      placeholder="Share vehicle make/model/year, tire size & winch setup, or plate thickness, sheet dimensions, quantity, and target timeline..."
                      className="w-full rounded-md border border-zinc-700 bg-[#0B0D10] px-4 py-3 text-sm sm:text-base text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 resize-y"
                    />
                  </div>

                  {/* 5. CAD / Sketch Upload Field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-zinc-200">
                      CAD / Sketch Upload Field{' '}
                      <span className="text-zinc-400 font-normal">
                        (Optional — .DXF, .DWG, .PDF, .JPG, .PNG up to 25MB)
                      </span>
                    </label>

                    <div
                      onDragEnter={(e) => {
                        e.preventDefault();
                        setDragActive(true);
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragActive(true);
                      }}
                      onDragLeave={(e) => {
                        e.preventDefault();
                        setDragActive(false);
                      }}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      className={`cursor-pointer rounded-lg border-2 border-dashed px-6 py-8 text-center transition-colors ${
                        dragActive
                          ? 'border-orange-500 bg-orange-500/10'
                          : 'border-zinc-700 bg-[#0B0D10] hover:border-zinc-500'
                      }`}
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        multiple
                        accept=".dxf,.dwg,.pdf,.jpg,.jpeg,.png"
                        className="sr-only"
                        onChange={(e) => validateAndAddFiles(e.target.files)}
                      />
                      <UploadCloud
                        className="w-9 h-9 mx-auto mb-3 text-orange-500"
                        aria-hidden="true"
                      />
                      <p className="text-sm sm:text-base font-medium text-zinc-200">
                        Drag &amp; drop blueprints or sketches here, or{' '}
                        <span className="text-orange-400 underline underline-offset-4">
                          browse files
                        </span>
                      </p>
                      <p className="font-mono text-xs text-zinc-500 mt-1.5">
                        Supports: .DXF, .DWG, .PDF, .JPG, .PNG up to 25MB
                      </p>
                    </div>

                    {files.length > 0 && (
                      <ul className="space-y-2 pt-2">
                        {files.map((file, idx) => (
                          <li
                            key={`${file.name}-${file.size}`}
                            className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-md border border-zinc-800 bg-[#0D1014] text-sm"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <FileCode2
                                className="w-4 h-4 text-orange-400 shrink-0"
                                aria-hidden="true"
                              />
                              <span className="truncate text-zinc-200 font-medium">
                                {file.name}
                              </span>
                              <span className="font-mono text-xs text-zinc-500 shrink-0">
                                {formatBytes(file.size)}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFile(idx)}
                              aria-label={`Remove ${file.name}`}
                              className="p-1.5 text-zinc-400 hover:text-red-400 transition-colors shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Submit CTA Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-md bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-zinc-950 font-bold text-base tracking-wide transition-colors shadow-lg shadow-orange-500/20"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Submit Blueprint for Review</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Shop Info & Specs Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
              <div className="rounded-xl border border-zinc-800 bg-[#13171E] p-6 space-y-5">
                <h2 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                  Workshop Details
                </h2>

                <ul className="space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-orange-500 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 block">
                        Location
                      </span>
                      <span className="text-zinc-200">{SITE_INFO.address}</span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone
                      className="w-4 h-4 text-orange-500 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 block">
                        Shop Line
                      </span>
                      <a
                        href={SITE_INFO.phoneHref}
                        className="text-zinc-200 hover:text-orange-400 transition-colors"
                      >
                        {SITE_INFO.phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-orange-500 mt-1 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="font-mono text-xs uppercase tracking-wider text-zinc-500 block">
                        Shop Hours
                      </span>
                      <span className="text-zinc-200">{SITE_INFO.hours}</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-[#13171E] p-6 space-y-4">
                <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">
                  Fast-Track Your Estimate
                </h3>
                <ul className="space-y-2.5 text-sm text-zinc-400">
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                    <span>
                      Off-Road Armor: Include vehicle year/make/model, tire size, and
                      winch model.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                    <span>
                      CNC Production: Attach clean 1:1 `.DXF` or `.DWG` files plus
                      material thickness &amp; quantity.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                    <span>
                      Repairs &amp; Trailers: Upload photos of damage or frame measurements.
                    </span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
