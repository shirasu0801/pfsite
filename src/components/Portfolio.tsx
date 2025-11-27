'use client'; // クライアントコンポーネントとしてマーク

import React, { useState, useEffect } from 'react';
import { Briefcase, Code, User, Mail, Github, Linkedin, ExternalLink } from 'lucide-react';
import { Skill, Project } from './types'; // 型定義をインポート

// ====================================================================
// 2. データ定義 (コンポーネント内で定義)
// ====================================================================

const initialSkills: Skill[] = [
  { name: 'TypeScript', level: 'Expert', icon: <Code className="w-5 h-5 text-blue-500" /> },
  { name: 'React/Next.js', level: 'Expert', icon: <img src="https://placehold.co/20x20/000/fff?text=R" alt="React" className="w-5 h-5" /> },
  { name: 'Tailwind CSS', level: 'Advanced', icon: <img src="https://placehold.co/20x20/06B6D4/fff?text=T" alt="Tailwind" className="w-5 h-5" /> },
  { name: 'Node.js/Express', level: 'Advanced', icon: <img src="https://placehold.co/20x20/43853d/fff?text=N" alt="Node" className="w-5 h-5" /> },
  { name: 'Firebase/Firestore', level: 'Intermediate', icon: <img src="https://placehold.co/20x20/FFCA28/000?text=F" alt="Firebase" className="w-5 h-5" /> },
];

const initialProjects: Project[] = [
  {
    title: 'リアルタイムチャットアプリケーション',
    description: 'TypeScriptとReact、Firestoreを使って開発したリアルタイムチャットアプリ。ユーザー認証とマルチルーム機能を実装。',
    technologies: ['React', 'TypeScript', 'Firestore', 'Tailwind CSS'],
    githubUrl: 'https://github.com/example/chat-app',
    liveUrl: 'https://live.example.com/chat-app',
  },
  {
    title: 'タスク管理API',
    description: 'Node.jsとExpress、PostgreSQLを使用したRESTful API。JWT認証とCRUD操作をサポート。',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'JWT'],
    githubUrl: 'https://github.com/example/task-api',
  },
  {
    title: 'シンプルなブログプラットフォーム',
    description: 'Next.jsの静的サイト生成(SSG)機能を利用した高速なブログ。Markdownのパースと動的ルーティングに対応。',
    technologies: ['Next.js', 'Markdown', 'SSG', 'Vercel'],
  },
];

// ====================================================================
// 3. サブコンポーネント定義
// ====================================================================

/**
 * スキルのバッジ表示コンポーネント
 */
const SkillBadge: React.FC<{ skill: Skill }> = ({ skill }) => {
  const getLevelColor = (level: Skill['level']): string => {
    switch (level) {
      case 'Expert': return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
      case 'Advanced': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
      case 'Intermediate': return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
      case 'Beginner': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
    }
  };

  return (
    <div className={`flex items-center space-x-2 p-3 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 ${getLevelColor(skill.level)} transition duration-300 hover:shadow-md`}>
      {skill.icon}
      <span className="font-semibold text-sm">{skill.name}</span>
      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/70 dark:bg-gray-800/70">
        {skill.level}
      </span>
    </div>
  );
};

/**
 * プロジェクトカードコンポーネント
 */
const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700">
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{project.title}</h3>
      <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.map((tech) => (
          <span key={tech} className="px-3 py-1 text-xs font-medium text-purple-700 bg-purple-100 rounded-full dark:bg-purple-900 dark:text-purple-300">
            {tech}
          </span>
        ))}
      </div>

      <div className="flex space-x-3">
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white transition duration-200"
          >
            <Github className="w-5 h-5 mr-1" />
            GitHub
          </a>
        )}
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200 transition duration-200"
          >
            <ExternalLink className="w-5 h-5 mr-1" />
            ライブデモ
          </a>
        )}
      </div>
    </div>
  );
};

// ====================================================================
// 4. ポートフォリオコンポーネント
// ====================================================================

const Portfolio: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'about' | 'skills' | 'projects'>('about');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // ダークモード切り替えのロジック
  useEffect(() => {
    // DOM操作はuseEffect内で行う
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // セクションナビゲーションのクリックハンドラ
  const handleNavClick = (section: 'about' | 'skills' | 'projects') => {
    setActiveSection(section);
    // スムーズスクロール
    document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
  };

  const NavItem: React.FC<{ section: 'about' | 'skills' | 'projects', label: string, icon: React.ReactNode }> = ({ section, label, icon }) => (
    <button
      onClick={() => handleNavClick(section)}
      className={`px-4 py-2 rounded-full text-sm font-medium transition duration-300 flex items-center space-x-2 ${
        activeSection === section
          ? 'bg-purple-600 text-white shadow-md'
          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      
      {/* ヘッダー/ナビゲーション (ここではクライアント側で動作) */}
      <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-extrabold text-purple-600">
            Kenta I. Portfolio (Next.js)
          </h1>
          
          {/* ナビゲーションメニュー (デスクトップ) */}
          <nav className="hidden md:flex space-x-4">
            <NavItem section="about" label="自己紹介" icon={<User className="w-4 h-4" />} />
            <NavItem section="skills" label="スキル" icon={<Code className="w-4 h-4" />} />
            <NavItem section="projects" label="プロジェクト" icon={<Briefcase className="w-4 h-4" />} />
          </nav>
          
          {/* ダークモードトグル */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:ring-2 ring-purple-500 transition duration-300"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </div>

        {/* ナビゲーションメニュー (モバイル) */}
        <div className="md:hidden flex justify-center space-x-2 p-2 border-t border-gray-100 dark:border-gray-700">
          <NavItem section="about" label="自己紹介" icon={<User className="w-4 h-4" />} />
          <NavItem section="skills" label="スキル" icon={<Code className="w-4 h-4" />} />
          <NavItem section="projects" label="プロジェクト" icon={<Briefcase className="w-4 h-4" />} />
        </div>
      </header>

      {/* メインコンテンツ */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">

        {/* ヒーローセクション/自己紹介 */}
        <section id="about" className="flex flex-col md:flex-row items-center space-y-8 md:space-y-0 md:space-x-12 pt-10">
          <div className="md:w-2/3">
            <p className="text-xl text-purple-600 dark:text-purple-400 font-semibold mb-2">ハロー、ワールド！</p>
            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight">
              私は<span className="text-purple-600 dark:text-purple-400">John Doe</span>です。
              <br />
              フルスタック開発者
            </h2>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-xl">
              TypeScriptとモダンなJavaScriptエコシステムに情熱を注ぐソフトウェア開発者です。
              特にReactとNode.jsを用いたスケーラブルなWebアプリケーションの構築を得意としています。
              新しい技術を学び、ユーザーに価値を提供するソリューションを作成することに喜びを感じます。
            </p>
            
            {/* ソーシャルリンク */}
            <div className="mt-8 flex space-x-4">
              <a 
                href="mailto:Doe.John@example.com" 
                className="p-3 rounded-full bg-purple-600 text-white hover:bg-purple-700 transition duration-300 shadow-lg"
                aria-label="Email"
              >
                <Mail className="w-6 h-6" />
              </a>
              <a 
                href="https://github.com/Doe.John-dev" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-gray-700 text-white hover:bg-gray-900 dark:bg-gray-300 dark:text-gray-900 dark:hover:bg-gray-100 transition duration-300 shadow-lg"
                aria-label="GitHub"
              >
                <Github className="w-6 h-6" />
              </a>
              <a 
                href="https://linkedin.com/in/Doe.John" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-blue-700 text-white hover:bg-blue-800 transition duration-300 shadow-lg"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-6 h-6" />
              </a>
            </div>
          </div>
          
          {/* プロフィール画像 */}
          <div className="md:w-1/3 flex justify-center">
            <img 
              src="https://placehold.co/300x300/6B46C1/ffffff?text=Doe.John" 
              alt="John Doeのプロフィール写真" 
              className="rounded-full w-64 h-64 object-cover border-4 border-purple-300 dark:border-purple-500 shadow-xl"
              // エラーハンドリングのためのフォールバック
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.onerror = null; 
                target.src="https://placehold.co/300x300/6B46C1/ffffff?text=Profile"
              }}
            />
          </div>
        </section>

        {/* スキルセクション */}
        <section id="skills">
          <h2 className="text-4xl font-bold text-center mb-10 text-gray-900 dark:text-white">スキル & 技術スタック</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {initialSkills.map((skill) => (
              <SkillBadge key={skill.name} skill={skill} />
            ))}
          </div>
        </section>

        {/* プロジェクトセクション */}
        <section id="projects">
          <h2 className="text-4xl font-bold text-center mb-10 text-gray-900 dark:text-white">主なプロジェクト</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {initialProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>
      </main>

      {/* フッター */}
      <footer className="mt-12 py-8 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-600 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} John Doe. All rights reserved.</p>
          <p className="mt-2 text-sm">このサイトはReactとTypeScriptで構築されています。</p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;