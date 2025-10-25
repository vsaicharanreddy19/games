import React, { useState } from 'react';
import { Home, Wand2, BookOpen, FlaskConical, Trophy, Camera, Menu, X } from 'lucide-react';
// Import all game components
import MagicWordWorkshop from './game1_magic_word_workshop';
import WordWorldGame from './word_world_game';
import LearningLaboratory from './learning_laboratory_game';
import MLChampionship from './ml_championship_game';
import EyeSpyCamera from './game8_eye_spy_camera';

type GameType = 'home' | 'magic-word' | 'word-world' | 'laboratory' | 'championship' | 'eye-spy';

const App = () => {
  const [currentGame, setCurrentGame] = useState<GameType>('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const games = [
    {
      id: 'magic-word' as GameType,
      title: 'Magic Word Workshop',
      description: 'Learn the basics of giving clear instructions to AI',
      icon: Wand2,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      component: MagicWordWorkshop
    },
    {
      id: 'word-world' as GameType,
      title: 'Word World',
      description: 'Expand your vocabulary and learn new words',
      icon: BookOpen,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      component: WordWorldGame
    },
    {
      id: 'laboratory' as GameType,
      title: 'Learning Laboratory',
      description: 'Experiment and discover how AI learns',
      icon: FlaskConical,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      component: LearningLaboratory
    },
    {
      id: 'championship' as GameType,
      title: 'ML Championship',
      description: 'Test your machine learning knowledge',
      icon: Trophy,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-50',
      component: MLChampionship
    },
    {
      id: 'eye-spy' as GameType,
      title: 'Eye Spy Camera',
      description: 'Learn about computer vision and image recognition',
      icon: Camera,
      color: 'from-red-500 to-rose-500',
      bgColor: 'bg-red-50',
      component: EyeSpyCamera
    }
  ];

  const currentGameData = games.find(g => g.id === currentGame);

  // Render current game
  if (currentGame !== 'home' && currentGameData) {
    const GameComponent = currentGameData.component;
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Navigation Bar */}
        <nav className="bg-white shadow-xl sticky top-0 z-50 border-b-4 border-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
          <div className={`h-1 bg-gradient-to-r ${currentGameData.color}`}></div>
          <div className="max-w-7xl mx-auto px-6 py-5">
            <div className="flex items-center justify-between">
              {/* Back Button */}
              <button
                onClick={() => setCurrentGame('home')}
                className="flex items-center gap-3 px-5 py-3 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 hover:from-blue-500 hover:to-purple-500 text-gray-700 hover:text-white font-bold transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
              >
                <Home className="w-6 h-6" />
                <span className="hidden sm:inline">Home</span>
              </button>
              
              {/* Game Title */}
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 bg-gradient-to-br ${currentGameData.color} rounded-2xl flex items-center justify-center shadow-lg transform hover:rotate-12 transition-transform duration-300`}>
                  <currentGameData.icon className="w-7 h-7 text-white" />
                </div>
                <div className="hidden md:block">
                  <h1 className="text-2xl font-black text-gray-900">
                    {currentGameData.title}
                  </h1>
                  <p className="text-sm text-gray-500 font-medium">AI Learning Game</p>
                </div>
              </div>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="md:hidden p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>

              {/* Desktop Game Selector */}
              <div className="hidden md:block">
                <select
                  value={currentGame}
                  onChange={(e) => setCurrentGame(e.target.value as GameType)}
                  className="px-6 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-200 focus:outline-none text-base font-bold cursor-pointer hover:border-purple-400 transition-all bg-white shadow-md hover:shadow-lg"
                >
                  <option value={currentGame}>✓ {currentGameData.title}</option>
                  <option disabled>───────────────</option>
                  {games.filter(g => g.id !== currentGame).map(game => (
                    <option key={game.id} value={game.id}>
                      {game.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
              <div className="md:hidden mt-6 pb-4 space-y-3 border-t-2 border-gray-100 pt-6 animate-in slide-in-from-top">
                <p className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-3">Switch Game</p>
                {games.filter(g => g.id !== currentGame).map(game => (
                  <button
                    key={game.id}
                    onClick={() => {
                      setCurrentGame(game.id);
                      setMenuOpen(false);
                    }}
                    className="w-full text-left px-5 py-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 flex items-center gap-4 transition-all duration-300 font-semibold text-gray-800 hover:text-purple-600 border-2 border-transparent hover:border-purple-200"
                  >
                    <div className={`w-10 h-10 bg-gradient-to-br ${game.color} rounded-xl flex items-center justify-center shadow-md`}>
                      <game.icon className="w-5 h-5 text-white" />
                    </div>
                    <span>{game.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Game Component */}
        <GameComponent />
      </div>
    );
  }

  // Home Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-3xl mb-8 shadow-2xl animate-pulse">
            <span className="text-7xl">🤖</span>
          </div>
          <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mb-6 tracking-tight leading-tight">
            AI Learning Games
          </h1>
          <div className="max-w-4xl mx-auto">
            <p className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4">
              Learn About AI Through Fun Interactive Games!
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
              Explore the world of artificial intelligence with Buddy the AI. 
              Each game teaches you something new about how AI works!
            </p>
          </div>
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {games.map((game, index) => {
            const Icon = game.icon;
            return (
              <div
                key={game.id}
                onClick={() => setCurrentGame(game.id)}
                className="group cursor-pointer"
              >
                <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-3 overflow-hidden border-2 border-gray-100">
                  {/* Card Header with Icon */}
                  <div className={`h-48 bg-gradient-to-br ${game.color} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-all duration-300"></div>
                    <div className="absolute top-6 right-6">
                      <span className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-bold text-gray-800 shadow-lg">
                        Game {index + 1}
                      </span>
                    </div>
                    <div className="flex items-center justify-center h-full">
                      <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-2xl">
                        <Icon className="w-14 h-14 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Card Content */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 transition-all duration-300">
                      {game.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {game.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                        Play Now
                      </span>
                      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <span className="text-white text-xl font-bold">→</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Section */}
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-gray-100">
            {/* Buddy Header */}
            <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-8">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center flex-shrink-0 shadow-xl">
                  <span className="text-5xl">🤖</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-3xl font-bold text-white mb-2">Meet Buddy, Your AI Guide!</h3>
                  <p className="text-blue-50 text-lg">
                    I'll help you understand how AI works through fun and interactive games.
                  </p>
                </div>
              </div>
            </div>

            {/* Learning Points */}
            <div className="p-10">
              <h4 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                🎓 What You'll Master
              </h4>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 border-2 border-blue-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-white text-2xl font-bold">✓</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-lg mb-2">Prompt Engineering</h5>
                      <p className="text-gray-700">Learn how to communicate clearly and effectively with AI systems</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6 border-2 border-purple-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-white text-2xl font-bold">✓</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-lg mb-2">Language Processing</h5>
                      <p className="text-gray-700">Discover how AI understands and processes human language</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6 border-2 border-green-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-white text-2xl font-bold">✓</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-lg mb-2">Machine Learning</h5>
                      <p className="text-gray-700">Understand how AI learns from data and improves over time</p>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-6 border-2 border-orange-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                      <span className="text-white text-2xl font-bold">✓</span>
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 text-lg mb-2">Computer Vision</h5>
                      <p className="text-gray-700">Explore how AI sees and recognizes objects in images</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Footer */}
            <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-8 text-center border-t-2 border-gray-200">
              <p className="text-2xl font-bold text-gray-800 mb-2">
                Ready to start your AI adventure?
              </p>
              <p className="text-gray-600 text-lg">
                Choose any game above to begin learning! 🚀
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;