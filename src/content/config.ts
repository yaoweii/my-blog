// 内容分类配置
export const categories = [
  { id: 'books', label: '书籍', icon: '📚', path: '/books' },
  { id: 'algorithms', label: '算法', icon: '🧮', path: '/algorithms' },
  { id: 'notes', label: '笔记', icon: '📝', path: '/notes' },
  { id: 'projects', label: '项目', icon: '🚀', path: '/projects' },
];

// 获取分类配置
export function getCategory(id: string) {
  return categories.find(cat => cat.id === id);
}
