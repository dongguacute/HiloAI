import React, { useState } from 'react';
import { Plus, X, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface CosmeticItem {
  id: string;
  name: string;
  category: string;
  shade: string;
  color: string;
}

const CATEGORIES = [
  { id: 'foundation', name: '粉底' },
  { id: 'lipstick', name: '口红' },
  { id: 'eyeshadow', name: '眼影' },
  { id: 'blush', name: '腮红' },
  { id: 'other', name: '其他' },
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

export default function Home() {
  const [items, setItems] = useState<CosmeticItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].id);
  const [shade, setShade] = useState('');
  const [color, setColor] = useState('#FF0000');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !shade.trim()) return;

    const newItem: CosmeticItem = {
      id: Date.now().toString(),
      name,
      category,
      shade,
      color,
    };

    setItems((prev) => [...prev, newItem]);
    setName('');
    setCategory(CATEGORIES[0].id);
    setShade('');
    setColor('#FF0000');
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen relative pb-24">
      {/* Empty State or List */}
      <div className="p-4 space-y-4">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-gray-400">
            <p>暂无化妆品记录</p>
            <p className="text-sm">点击右下角按钮添加</p>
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

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-32 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-40"
      >
        <Plus size={24} />
      </motion.button>

      {/* Modal */}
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
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">添加化妆品</h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAdd} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    分类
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
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    名称
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="请输入名称"
                    className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                </div>

                {PRESETS[category] ? (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      选择色号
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
                        placeholder="或手动输入色号名称"
                        className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      />
                      <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="w-10 h-10 p-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 cursor-pointer"
                        title="自定义颜色"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      色号
                    </label>
                    <div className="flex gap-4">
                      <input
                        type="text"
                        value={shade}
                        onChange={(e) => setShade(e.target.value)}
                        placeholder="请输入色号"
                        className="flex-1 px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <input
                        type="color"
                        value={color}
                        onChange={(e) => setColor(e.target.value)}
                        className="w-12 h-10 p-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 cursor-pointer"
                      />
                    </div>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={!name.trim() || !shade.trim()}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  确认添加
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
