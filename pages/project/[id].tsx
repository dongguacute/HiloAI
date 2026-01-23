import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/router';
import { useTranslation } from 'react-i18next';
import { Plus, X, Trash2, Camera, Upload, Sun, ChevronDown, Sparkles, Zap, Maximize2, ArrowLeft, Check, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { analyzeImage, LightAnalysisResult } from '../../utils/lightAnalysis';
import { calculateOptimalLight } from '../../utils/smartLight';
import { getProject, updateProject } from '../../lib/storage';
import { Project, Item, CosmeticItem, EnvironmentItem } from '../../types';
import Link from 'next/link';

const CATEGORIES = [
  { id: 'foundation', name: 'Foundation' },
  { id: 'lipstick', name: 'Lipstick' },
  { id: 'eyeshadow', name: 'Eyeshadow' },
  { id: 'blush', name: 'Blush' },
  { id: 'other', name: 'Other' },
];

// Comprehensive foundation shade presets
const FOUNDATION_SHADES = [
  // Fair
  { color: '#F9E4D4', name: 'Fair Neutral' },
  { color: '#FBDAC3', name: 'Fair Warm' },
  { color: '#FAD8CD', name: 'Fair Cool' },
  // Light
  { color: '#EFCBAF', name: 'Light Neutral' },
  { color: '#ECC3A0', name: 'Light Warm' },
  { color: '#E8C0B3', name: 'Light Cool' },
  // Medium
  { color: '#D6A680', name: 'Medium Neutral' },
  { color: '#D19E73', name: 'Medium Warm' },
  { color: '#CE9986', name: 'Medium Cool' },
  // Tan
  { color: '#B68058', name: 'Tan Neutral' },
  { color: '#AE764C', name: 'Tan Warm' },
  { color: '#A97361', name: 'Tan Cool' },
  // Deep
  { color: '#8C5A3C', name: 'Deep Neutral' },
  { color: '#824E2F', name: 'Deep Warm' },
  { color: '#7B4A39', name: 'Deep Cool' },
  // Rich
  { color: '#5C3321', name: 'Rich Neutral' },
  { color: '#522B1C', name: 'Rich Warm' },
  { color: '#4F2A21', name: 'Rich Cool' },
];

const LIPSTICK_SHADES = [
  { color: '#D32F2F', name: 'Classic Red' },
  { color: '#9B111E', name: 'Ruby' },
  { color: '#E91E63', name: 'Pink' },
  { color: '#C2185B', name: 'Rose' },
  { color: '#FF7F50', name: 'Coral' },
  { color: '#D7A990', name: 'Nude' },
  { color: '#880E4F', name: 'Berry' },
  { color: '#795548', name: 'Brown' },
  { color: '#B71C1C', name: 'Dark Red' },
  { color: '#F48FB1', name: 'Light Pink' },
  { color: '#BA68C8', name: 'Mauve' },
  { color: '#4A148C', name: 'Deep Plum' },
];

const EYESHADOW_SHADES = [
  { color: '#F7E7CE', name: 'Champagne' },
  { color: '#CD7F32', name: 'Bronze' },
  { color: '#5D4037', name: 'Brown' },
  { color: '#483C32', name: 'Taupe' },
  { color: '#708090', name: 'Slate' },
  { color: '#FFD700', name: 'Gold' },
  { color: '#C0C0C0', name: 'Silver' },
  { color: '#2F4F4F', name: 'Dark Slate' },
  { color: '#800080', name: 'Purple' },
  { color: '#000080', name: 'Navy' },
  { color: '#228B22', name: 'Forest Green' },
  { color: '#FF69B4', name: 'Hot Pink' },
];

const BLUSH_SHADES = [
  { color: '#FFCCB3', name: 'Peach' },
  { color: '#FFAB91', name: 'Coral' },
  { color: '#F48FB1', name: 'Rose' },
  { color: '#F8BBD0', name: 'Pink' },
  { color: '#CE93D8', name: 'Berry' },
  { color: '#D81B60', name: 'Deep Rose' },
  { color: '#E57373', name: 'Warm Red' },
  { color: '#BA68C8', name: 'Mauve' },
];

const PRESETS: Record<string, { color: string; name: string }[]> = {
  foundation: FOUNDATION_SHADES,
  lipstick: LIPSTICK_SHADES,
  eyeshadow: EYESHADOW_SHADES,
  blush: BLUSH_SHADES,
};

export default function ProjectDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { t } = useTranslation();
  const [project, setProject] = useState<Project | undefined>(undefined);
  const [items, setItems] = useState<Item[]>([]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEnvModalOpen, setIsEnvModalOpen] = useState(false);
  const [isSmartLightModalOpen, setIsSmartLightModalOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Smart Light State
  const [selectedCosmeticIds, setSelectedCosmeticIds] = useState<string[]>([]);
  const [selectedEnvId, setSelectedEnvId] = useState<string>('');
  const [isFullScreenLight, setIsFullScreenLight] = useState(false);
  const [smartLightColor, setSmartLightColor] = useState('#FFFFFF');
  const [smartLightInfo, setSmartLightInfo] = useState('');

  // Cosmetic Form State
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [shade, setShade] = useState('');
  const [color, setColor] = useState('#FF0000');

  // Environment Form State
  const [envName, setEnvName] = useState('');
  const [envResult, setEnvResult] = useState<LightAnalysisResult | null>(null);
  const [thumbnail, setThumbnail] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (id) {
      const p = getProject(id as string);
      if (p) {
        // Defer state update to avoid "synchronous state update in effect" warning
        setTimeout(() => {
          setProject(p);
          setItems(p.items);
        }, 0);
      } else {
        // Project not found
        router.push('/');
      }
    }
  }, [id, router]);

  const updateItems = (newItems: Item[]) => {
    setItems(newItems);
    if (project) {
      const updatedProject = { ...project, items: newItems };
      setProject(updatedProject);
      updateProject(updatedProject);
    }
  };

  const startCamera = async (modeOverride?: 'user' | 'environment') => {
    const mode = modeOverride || facingMode;

    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: mode } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      alert(t('CameraPermissionError'));
      setIsCameraActive(false);
    }
  };

  const toggleCamera = () => {
    const newMode = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(newMode);
    startCamera(newMode);
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
      setIsCameraActive(false);
    }
  };

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        const result = analyzeImage(canvas, context);
        setEnvResult(result);
        setThumbnail(canvas.toDataURL('image/jpeg', 0.5));
        stopCamera();
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          if (canvasRef.current) {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            if (ctx) {
              canvas.width = img.width;
              canvas.height = img.height;
              ctx.drawImage(img, 0, 0);
              const result = analyzeImage(canvas, ctx);
              setEnvResult(result);
              setThumbnail(canvas.toDataURL('image/jpeg', 0.5));
            }
          }
        };
        img.src = event.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddCosmetic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !shade.trim()) return;

    const newItem: CosmeticItem = {
      type: 'cosmetic',
      id: Date.now().toString(),
      name,
      category,
      shade,
      color,
    };

    updateItems([...items, newItem]);
    setName('');
    setCategory(CATEGORIES[0].id);
    setShade('');
    setColor('#FF0000');
    setIsModalOpen(false);
  };

  const handleAddEnvironment = () => {
    if (!envName.trim() || !envResult) return;

    const newItem: EnvironmentItem = {
      type: 'environment',
      id: Date.now().toString(),
      name: envName,
      params: envResult,
      thumbnail: thumbnail || undefined
    };

    updateItems([...items, newItem]);
    setEnvName('');
    setEnvResult(null);
    setThumbnail(null);
    setIsEnvModalOpen(false);
    stopCamera();
  };

  const handleStartSmartLight = () => {
    const cosmetics = items.filter(i => selectedCosmeticIds.includes(i.id) && i.type === 'cosmetic') as CosmeticItem[];
    const env = items.find(i => i.id === selectedEnvId && i.type === 'environment') as EnvironmentItem;

    if (env) {
      const result = calculateOptimalLight(
        env.params,
        cosmetics.map(c => c.color)
      );
      setSmartLightColor(result.color);
      setSmartLightInfo(result.description);
      setIsFullScreenLight(true);
      setIsSmartLightModalOpen(false);
    }
  };

  const handleDelete = (id: string) => {
    updateItems(items.filter((item) => item.id !== id));
  };

  if (!project) return null;

  return (
    <div className="min-h-screen relative pb-40">
      {/* Header */}
      <div className="bg-white/80 dark:bg-black/80 backdrop-blur-md sticky top-0 z-20 border-b border-gray-200 dark:border-gray-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300">
            <ArrowLeft size={24} />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-gray-900 dark:text-white leading-tight">{project.name}</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">{project.description || t('ProjectDescription')}</p>
          </div>
        </div>
        
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`p-2 rounded-full transition-all ${
            isMenuOpen ? 'bg-gray-100 dark:bg-gray-800 rotate-45' : 'hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
        >
          <Plus size={24} className="text-gray-900 dark:text-white" />
        </button>
      </div>

      {/* Dropdown Menu for Adding Items */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/20 backdrop-blur-[1px] z-30"
            />
            <div key="menu-items" className="fixed top-16 right-4 flex flex-col gap-3 z-40 items-end">
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.9 }}
                className="flex items-center gap-3 flex-row-reverse"
              >
                <button
                  onClick={() => {
                    setIsEnvModalOpen(true);
                    setIsMenuOpen(false);
                    startCamera();
                  }}
                  className="bg-orange-500 text-white p-3 rounded-full shadow-lg hover:bg-orange-600 transition-colors flex items-center gap-2 pr-4"
                >
                  <Sun size={20} />
                  <span className="text-sm font-medium">{t('AmbientLight')}</span>
                </button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.9 }}
                transition={{ delay: 0.05 }}
                className="flex items-center gap-3 flex-row-reverse"
              >
                <button
                  onClick={() => {
                    setIsModalOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="bg-pink-500 text-white p-3 rounded-full shadow-lg hover:bg-pink-600 transition-colors flex items-center gap-2 pr-4"
                >
                  <Plus size={20} />
                  <span className="text-sm font-medium">{t('Cosmetics')}</span>
                </button>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>


      {/* Item List */}
      <div className="p-4 space-y-4">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[50vh] text-gray-400">
            <p>{t('NoCosmetics')}</p>
            <p className="text-sm mt-2">{t('ClickToAdd')}</p>
          </div>
        ) : (
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white dark:bg-gray-900 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 flex justify-between items-center"
              >
                {item.type === 'cosmetic' ? (
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-8 h-8 rounded-full border border-gray-200 dark:border-gray-700 shadow-sm"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{item.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <span className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-xs">
                          {CATEGORIES.find(c => c.id === item.category)?.name}
                        </span>
                        <span>{item.shade}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800 overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-700">
                      {item.thumbnail ? (
                        <img src={item.thumbnail} alt={item.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400">
                          <Sun size={20} />
                        </div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{item.name}</h3>
                      <div className="flex flex-col text-xs text-gray-500 dark:text-gray-400">
                        <span>{item.params.colorTemperature}K | {item.params.brightness} Lux</span>
                        <span className="text-[10px] font-mono mt-0.5 text-gray-400">{t('JSONReady')}</span>
                      </div>
                    </div>
                  </div>
                )}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Big Smart Light Button */}
      <div className="fixed bottom-20 left-0 right-0 px-6 z-30">
        <button
          onClick={() => setIsSmartLightModalOpen(true)}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 font-bold text-lg"
        >
          <Sparkles size={24} />
          {t('SmartLight')}
        </button>
      </div>

      {/* Cosmetic Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-4 right-4 bottom-24 md:left-auto md:right-6 md:w-96 bg-white dark:bg-gray-900 rounded-2xl shadow-xl z-50 p-6 border border-gray-100 dark:border-gray-800"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{t('AddCosmetic')}</h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAddCosmetic} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('Category')}
                  </label>
                  <div className="grid grid-cols-5 gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`py-2 px-1 text-sm rounded-lg border transition-all ${
                          category === cat.id
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-blue-500'
                        }`}
                      >
                        {t(cat.name)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('Name')}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t('EnterName')}
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                </div>

                {PRESETS[category] ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        {t('SelectShade')}
                      </label>
                    <div className="grid grid-cols-6 gap-2 max-h-48 overflow-y-auto p-1">
                      {PRESETS[category].map((s) => (
                        <button
                          key={s.name}
                          type="button"
                          onClick={() => {
                            setColor(s.color);
                            setShade(s.name);
                          }}
                          className={`group relative w-full aspect-square rounded-full border-2 transition-all ${
                            color === s.color ? 'border-blue-600 scale-110' : 'border-transparent hover:scale-105'
                          }`}
                          style={{ backgroundColor: s.color }}
                          title={s.name}
                        >
                          {color === s.color && (
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="w-2 h-2 bg-white rounded-full shadow-sm" />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                    <div className="mt-2 flex gap-4">
                      <input
                        type="text"
                        value={shade}
                        onChange={(e) => setShade(e.target.value)}
                        placeholder={t('OrEnterShadeName')}
                        className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      />
                      <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="w-10 h-10 p-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 cursor-pointer"
                        title={t('CustomColor')}
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      {t('Shade')}
                    </label>
                    <div className="flex gap-4">
                      <input
                        type="text"
                        value={shade}
                        onChange={(e) => setShade(e.target.value)}
                        placeholder={t('EnterShade')}
                        className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="w-10 h-10 p-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 cursor-pointer"
                        title={t('CustomColor')}
                      />
                    </div>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={!name.trim() || !shade.trim()}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t('ConfirmAdd')}
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Environment Modal */}
      <AnimatePresence>
        {isEnvModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsEnvModalOpen(false);
                stopCamera();
              }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-4 right-4 bottom-24 md:left-auto md:right-6 md:w-96 bg-white dark:bg-gray-900 rounded-2xl shadow-xl z-50 p-6 border border-gray-100 dark:border-gray-800 max-h-[80vh] overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{t('CaptureAmbientLight')}</h2>
                <button
                  onClick={() => {
                    setIsEnvModalOpen(false);
                    stopCamera();
                  }}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="relative aspect-video bg-black rounded-lg overflow-hidden flex items-center justify-center">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    className={`absolute inset-0 w-full h-full object-cover ${!isCameraActive ? 'hidden' : ''}`}
                  />
                  <canvas ref={canvasRef} className="hidden" />
                  
                  {!isCameraActive && !thumbnail && (
                    <div className="text-gray-500 flex flex-col items-center">
                      <Camera size={32} className="mb-2" />
                      <span className="text-sm">{t('ClickToStartCamera')}</span>
                    </div>
                  )}

                  {thumbnail && !isCameraActive && (
                    <img src={thumbnail} alt="Preview" className="absolute inset-0 w-full h-full object-cover" />
                  )}

                  {isCameraActive && (
                    <button 
                      onClick={toggleCamera}
                      className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors z-10"
                      title={t('SwitchCamera')}
                    >
                      <RefreshCw size={20} />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => isCameraActive ? captureImage() : startCamera()}
                    className="flex items-center justify-center gap-2 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Camera size={18} />
                    {isCameraActive ? t('TakePhoto') : t('StartCamera')}
                  </button>
                  <label className="flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <Upload size={18} />
                    {t('UploadImage')}
                    <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
                  </label>
                </div>

                {envResult && (
                  <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl space-y-3">
                    <h3 className="font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-700 pb-2">
                      {t('AnalysisResult')}
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500 dark:text-gray-400 block text-xs">{t('AnalysisResultFields.ColorTemperature')}</span>
                        <span className="font-semibold">{envResult.colorTemperature} K</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400 block text-xs">{t('AnalysisResultFields.Brightness')}</span>
                        <span className="font-semibold">{envResult.brightness} Lux</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400 block text-xs">{t('AnalysisResultFields.ShadowDistribution')}</span>
                        <span className="font-semibold">{envResult.shadowDistribution.shadows}%</span>
                      </div>
                      <div>
                        <span className="text-gray-500 dark:text-gray-400 block text-xs">{t('AnalysisResultFields.DominantSpectrum')}</span>
                        <span className="font-semibold text-blue-500">{envResult.spectralPeak.dominant} Channel</span>
                      </div>
                    </div>
                    <div className="pt-2">
                      <details className="text-xs text-gray-500">
                        <summary className="cursor-pointer hover:text-blue-500">{t('ViewFullJSON')}</summary>
                        <pre className="mt-2 p-2 bg-gray-100 dark:bg-gray-900 rounded overflow-x-auto">
                          {JSON.stringify(envResult, null, 2)}
                        </pre>
                      </details>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('EnvironmentName')}
                  </label>
                  <input
                    type="text"
                    value={envName}
                    onChange={(e) => setEnvName(e.target.value)}
                    placeholder={t('EnvironmentNamePlaceholder')}
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <button
                  onClick={handleAddEnvironment}
                  disabled={!envResult || !envName.trim()}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {t('SaveEnvironmentParams')}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Smart Light Modal */}
      <AnimatePresence>
        {isSmartLightModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSmartLightModalOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-4 right-4 bottom-24 md:left-auto md:right-6 md:w-96 bg-white dark:bg-gray-900 rounded-2xl shadow-xl z-50 p-6 border border-gray-100 dark:border-gray-800"
            >
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Sparkles className="text-purple-500" size={24} />
                  {t('SmartLight')}
                </h2>
                <button
                  onClick={() => setIsSmartLightModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('SelectCosmetic')}
                  </label>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {items.filter(i => i.type === 'cosmetic').length === 0 ? (
                        <p className="text-sm text-gray-400 italic">{t('NoCosmetics')}</p>
                    ) : (
                        items.filter(i => i.type === 'cosmetic').map(item => {
                            const isSelected = selectedCosmeticIds.includes(item.id);
                            return (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        if (isSelected) {
                                            setSelectedCosmeticIds(prev => prev.filter(id => id !== item.id));
                                        } else {
                                            const category = (item as CosmeticItem).category;
                                            setSelectedCosmeticIds(prev => {
                                                const filtered = prev.filter(id => {
                                                    const existingItem = items.find(i => i.id === id) as CosmeticItem | undefined;
                                                    return existingItem?.category !== category;
                                                });
                                                return [...filtered, item.id];
                                            });
                                        }
                                    }}
                                    className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
                                        isSelected 
                                            ? 'bg-purple-50 dark:bg-purple-900/20 border-purple-500' 
                                            : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-purple-300'
                                    }`}
                                >
                                    <div 
                                        className="w-6 h-6 rounded-full border border-gray-200 dark:border-gray-600 shadow-sm flex-shrink-0"
                                        style={{ backgroundColor: (item as CosmeticItem).color }}
                                    />
                                    <span className="flex-1 text-left text-sm font-medium text-gray-900 dark:text-white truncate">
                                        {item.name}
                                    </span>
                                    {isSelected && <Check size={18} className="text-purple-600 dark:text-purple-400" />}
                                </button>
                            );
                        })
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    {t('SelectEnvironment')}
                  </label>
                  <div className="relative">
                    <select
                      value={selectedEnvId}
                      onChange={(e) => setSelectedEnvId(e.target.value)}
                      className="w-full appearance-none px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="">{t('PleaseSelect')}</option>
                      {items.filter(i => i.type === 'environment').map(item => (
                        <option key={item.id} value={item.id}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                  </div>
                </div>

                <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl text-sm text-purple-700 dark:text-purple-300">
                  <p className="flex gap-2">
                    <Zap size={16} className="flex-shrink-0 mt-0.5" />
                    {t('SmartLightDescription')}
                  </p>
                </div>

                <button
                  onClick={handleStartSmartLight}
                  disabled={!selectedEnvId}
                  className="w-full bg-purple-600 text-white py-3 rounded-xl font-medium hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <Maximize2 size={20} />
                  {t('StartFullScreenLight')}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Full Screen Light Overlay */}
      <AnimatePresence>
        {isFullScreenLight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center transition-colors duration-1000"
            style={{ backgroundColor: smartLightColor }}
          >
            <div className="absolute top-8 left-0 right-0 text-center px-4 pointer-events-none">
              <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="inline-block bg-black/20 backdrop-blur-md text-white/90 px-6 py-3 rounded-full text-sm font-medium shadow-lg"
              >
                {smartLightInfo}
              </motion.div>
            </div>
            
            <button
              onClick={() => setIsFullScreenLight(false)}
              className="absolute bottom-12 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white p-4 rounded-full transition-all hover:scale-110 active:scale-95 shadow-lg border border-white/20"
            >
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
