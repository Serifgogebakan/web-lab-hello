import { useState, useEffect } from 'react';
import Button from './components/Button';
import Input from './components/Input';
import Card from './components/Card';
import UIKit from './pages/UIKit';
import Alert from './components/Alert';
import type { Project, Category, SortField, SortOrder } from './types/project';
import { fetchProjects } from './services/projectService';
import { applyFilters } from './utils/projectHelpers';

function getInitialDarkMode(): boolean {
  const savedTheme = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return savedTheme === 'dark' || (!savedTheme && prefersDark);
}

function App() {
  const [darkMode, setDarkMode] = useState(getInitialDarkMode);
  const [currentPage, setCurrentPage] = useState('portfolio');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">

      {/* ===== ÜST NAVİGASYON (NAVBAR) ===== */}
      <nav className="sticky top-0 z-50 bg-[#0b1120] border-b border-gray-800 shadow-md">
        {/* İçeriği ortalamak ve sağ/sol kısımları boş bırakmak için max-w-5xl kullanıldı */}
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="flex h-20 items-center justify-between">
            
            {/* SOL: Logo (ŞMG) */}
            <div className="flex items-center flex-1 justify-start">
              <span className="text-2xl font-black tracking-tighter text-blue-500">
                ŞMG
              </span>
            </div>

            {/* ORTA: Hakkımda / Projeler / İletişim */}
            <div className="hidden md:flex flex-[2] justify-center space-x-8 items-center">
              {currentPage === 'portfolio' ? (
                <>
                  <a href="#hakkimda" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">Hakkımda</a>
                  <a href="#projeler" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">Projeler</a>
                  <a href="#iletisim" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">İletişim</a>
                </>
              ) : (
                <div className="w-full"></div>
              )}
            </div>

            {/* SAĞ: Portfolyo, UI Kit ve Dark Mode */}
            <div className="flex flex-1 items-center justify-end space-x-8">
              <button
                onClick={() => setCurrentPage('portfolio')}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  currentPage === 'portfolio'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                Portfolyo
              </button>
              <button
                onClick={() => setCurrentPage('uikit')}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                  currentPage === 'uikit'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                }`}
              >
                UI Kit
              </button>
              
              <button
                onClick={toggleDarkMode}
                className="text-xl md:text-2xl hover:scale-110 transition-transform focus:outline-none pl-2 border-l border-gray-700"
                aria-label="Tema değiştir"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>

          {/* Mobilde Orta Menü Alt Satıra Düşer */}
          {currentPage === 'portfolio' && (
            <div className="md:hidden flex justify-center gap-6 pb-4 border-t border-gray-800 pt-4">
              <a href="#hakkimda" className="text-sm font-semibold text-gray-300 hover:text-white">Hakkımda</a>
              <a href="#projeler" className="text-sm font-semibold text-gray-300 hover:text-white">Projeler</a>
              <a href="#iletisim" className="text-sm font-semibold text-gray-300 hover:text-white">İletişim</a>
            </div>
          )}
        </div>
      </nav>

      {/* Page Content */}
      {currentPage === 'portfolio' ? <PortfolioPage /> : <UIKit />}
    </div>
  );
}

// ===== PORTFOLIO SAYFASI =====
function PortfolioPage() {
  //--- STATE--
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [sortField, setSortField] = useState<SortField>("year");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  //--- VERİ ÇEKME--
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Bilinmeyen hata");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  //--- TÜRETİLMİŞ (DERIVED) VERİ--
  const filtered = applyFilters(projects, search, category, sortField, sortOrder);
  const categories: (Category | "all")[] = ["all", "frontend", "fullstack", "backend"];

  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-blue-800 text-white p-2 z-50">
        Ana içeriğe atla
      </a>

      <main id="main-content" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* --- HAKKIMDA --- */}
        <section id="hakkimda" className="py-24">
          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 md:p-12 flex flex-col items-center text-center">
            <img
              src="/profil.jpg"
              alt="Şerif Miraç Gögebakan vesikalık fotoğrafı"
              width={1024}
              height={1024}
              fetchPriority="high"
              className="w-40 h-40 rounded-full object-cover border-4 border-blue-100 dark:border-gray-800 mb-6 shadow-md"
            />
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
              Şerif Miraç Gögebakan
            </h1>
            <p className="text-xl text-blue-600 dark:text-blue-400 font-semibold mb-6">
              Frontend Geliştirici
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-8 leading-relaxed">
              Modern web teknolojileriyle kullanıcı dostu, hızlı ve performanslı arayüzler oluşturuyorum. Tasarım detaylarına ve kullanıcı deneyimine büyük önem veriyorum.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['React', 'TypeScript', 'Tailwind CSS', 'Node.js'].map((skill) => (
                <span key={skill} className="px-5 py-2 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium border border-gray-200 dark:border-gray-700">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* --- PROJELERİM --- */}
        <section id="projeler" className="py-24">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              Projelerim
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* HATA DURUMU */}
          {error && (
            <div className="mb-8">
              <Alert variant="error" title="Hata">
                {error}
              </Alert>
            </div>
          )}

          {/* FİLTRELER */}
          <div className="flex flex-col md:flex-row gap-4 mb-12 items-center justify-between bg-white dark:bg-gray-900 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
            <div className="w-full md:w-1/3">
              <Input 
                id="search"
                placeholder="Proje ara..."
                value={search}
                onChange={e => setSearch(e.target.value)} 
              />
            </div>
            <div className="flex gap-2 flex-wrap justify-center w-full md:w-auto">
              {categories.map(cat => (
                <Button 
                  key={cat}
                  variant={category === cat ? "primary" : "ghost"}
                  size="sm"
                  onClick={() => setCategory(cat)}
                >
                  {cat === "all" ? "Tümü" : cat}
                </Button>
              ))}
            </div>
            <div className="flex gap-2 w-full md:w-auto justify-end">
              <select 
                value={sortField}
                onChange={e => setSortField(e.target.value as SortField)}
                className="border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="year">Yıl</option>
                <option value="title">Başlık</option>
              </select>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSortOrder(o => o === "asc" ? "desc" : "asc")}
              >
                {sortOrder === "asc" ? "A-Z" : "Z-A"}
              </Button>
            </div>
          </div>

          {/* YÜKLENİYOR */}
          {loading && (
            <p className="text-center text-gray-500 py-12">Yükleniyor...</p>
          )}

          {/* PROJE LİSTESİ */}
          {!loading && filtered.length === 0 && !error && (
            <p className="text-center text-gray-500 py-12">Eşleşen proje bulunamadı.</p>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {!loading && filtered.length > 0 ? (
              filtered.map(project => (
                <Card
                  key={project.id}
                  variant="elevated"
                  title={project.title}
                  image={project.image}
                  imageAlt={project.title}
                  imageWidth={640}
                  imageHeight={640}
                >
                  <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {project.tech.map(tech => (
                      <span key={tech} className="text-xs px-2 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-md font-medium border border-blue-200 dark:border-blue-800">
                        {tech}
                      </span>
                    ))}
                  </div>
                </Card>
              ))
            ) : null}
          </div>

          {/* SONUÇ SAYISI */}
          {!loading && !error && (
            <p className="text-sm text-gray-500 mt-8 text-center font-medium">
              {filtered.length} / {projects.length} proje gösteriliyor
            </p>
          )}
        </section>

        {/* --- İLETİŞİM --- */}
        <section id="iletisim" className="py-24 max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
              İletişim
            </h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 md:p-10">
            <form action="#" method="POST" className="space-y-6">
              <Input
                id="name"
                label="Ad Soyad"
                placeholder="Örn: Ahmet Yılmaz"
                required
              />
              <Input
                id="email"
                label="E-posta"
                type="email"
                placeholder="Örn: ornek@mail.com"
                required
              />
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                  Mesajınız
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  placeholder="Mesajınızı buraya yazın..."
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors resize-none"
                ></textarea>
              </div>
              <Button variant="primary" size="lg" type="submit" className="w-full font-bold">
                Mesajı Gönder
              </Button>
            </form>
          </div>
        </section>

      </main>

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 py-8 text-center mt-12">
        <p className="text-gray-500 dark:text-gray-400">
          &copy; 2026 Şerif Miraç Gögebakan. Tüm hakları saklıdır.
        </p>
      </footer>
    </>
  );
}

export default App;