import React, { useState, useEffect } from 'react';
import { Wand2, Check, X, Sparkles, Book, ArrowRight, Star, Award, Volume2 } from 'lucide-react';

// Types
type GameState = 'intro' | 'playing' | 'complete';

interface IncorrectHints {
  [key: string]: string;
}

interface Task {
  id: number;
  instruction: string;
  scene: string;
  correctCommands: string[];
  incorrectHints: IncorrectHints;
  buddyResponse: string;
  learningPoint: string;
}

// Game 1: The Magic Word Workshop - Prompt Engineering Basics
const MagicWordWorkshop = () => {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [currentTask, setCurrentTask] = useState<number>(0);
  const [userCommand, setUserCommand] = useState<string>('');
  const [feedback, setFeedback] = useState<string>('');
  const [score, setScore] = useState<number>(0);
  const [completedTasks, setCompletedTasks] = useState<number[]>([]);
  const [buddyMessage, setBuddyMessage] = useState<string>('');
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  // Game tasks with specific commands and variations
  const tasks: Task[] = [
    {
      id: 1,
      instruction: "Help Buddy pick up the red book from the shelf",
      scene: "workshop",
      correctCommands: ["pick up the red book", "get the red book", "take the red book"],
      incorrectHints: {
        "pick up book": "Which book? There are many books here. Try being more specific about the color!",
        "get book": "I see lots of books! Can you tell me which one?",
        "red": "What should I do with the red book? Try using an action word like 'pick up' or 'get'.",
        "pick up": "Pick up what? Be more specific!"
      },
      buddyResponse: "Great! I found the red book! 📕",
      learningPoint: "Specific words get specific results!"
    },
    {
      id: 2,
      instruction: "Ask Buddy to find all the toys in the workshop",
      scene: "workshop",
      correctCommands: ["find all the toys", "locate all toys", "search for all toys", "get all the toys"],
      incorrectHints: {
        "find toys": "How many toys should I find? Try adding 'all' to be clear!",
        "get toys": "Should I get some toys or all of them?",
        "toys": "What should I do with the toys? Try using words like 'find' or 'get'.",
        "find toy": "Just one toy? Try asking for 'all the toys'!"
      },
      buddyResponse: "Found them! I collected 5 toys: 🧸 🚗 🎨 ⚽ 🎮",
      learningPoint: "Words like 'all' help AI understand quantity!"
    },
    {
      id: 3,
      instruction: "Tell Buddy to sort the pencils by color",
      scene: "workshop",
      correctCommands: ["sort the pencils by color", "organize the pencils by color", "arrange pencils by color"],
      incorrectHints: {
        "sort pencils": "Sort them how? By size? By color? Be more specific!",
        "color pencils": "What should I do with the colored pencils?",
        "sort": "Sort what? And how should I sort them?",
        "organize pencils": "Organize them how? By color? By length?"
      },
      buddyResponse: "Done! Sorted into groups: 🔴 Red | 🔵 Blue | 🟢 Green | 🟡 Yellow",
      learningPoint: "Adding details like 'by color' makes instructions clearer!"
    }
  ];

  const currentTaskData = tasks[currentTask];

  // Check if command is correct
  const checkCommand = () => {
    const command = userCommand.toLowerCase().trim();
    
    if (!command) {
      setFeedback("Oops! You need to type a command first.");
      return;
    }

    setIsAnimating(true);
    
    // Check for exact or close matches
    const isCorrect = currentTaskData.correctCommands.some(correct => 
      command.includes(correct) || correct.includes(command)
    );

    if (isCorrect) {
      // Correct answer!
      setFeedback('');
      setBuddyMessage(currentTaskData.buddyResponse);
      setScore(score + 100);
      setCompletedTasks([...completedTasks, currentTask]);
      
      setTimeout(() => {
        if (currentTask < tasks.length - 1) {
          setCurrentTask(currentTask + 1);
          setUserCommand('');
          setBuddyMessage('');
          setIsAnimating(false);
        } else {
          setGameState('complete');
        }
      }, 2500);
    } else {
      // Check for specific hints
      const hint = Object.keys(currentTaskData.incorrectHints).find(key => 
        command.includes(key)
      );
      
      if (hint) {
        setFeedback(currentTaskData.incorrectHints[hint] || "Hmm, Buddy doesn't understand. Try using clear action words and being specific!");
      } else {
        setFeedback("Hmm, Buddy doesn't understand. Try using clear action words and being specific!");
      }
      setIsAnimating(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      checkCommand();
    }
  };

  // Intro Screen
  if (gameState === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mb-4 animate-bounce">
              <Wand2 className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              The Magic Word Workshop
            </h1>
            <p className="text-lg text-gray-600">
              Chapter 1: Introduction to Prompt Engineering
            </p>
          </div>

          {/* Introduction Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 border-4 border-purple-200">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">🤖</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-2">Meet Buddy!</h3>
                <p className="text-gray-700 leading-relaxed">
                  "Hi there! I'm Buddy, your AI friend! I'm here to help you learn about AI. 
                  But here's the thing - I can only do what you tell me to do. 
                  Just like when you give directions to a friend, you need to be clear and specific!"
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                What You'll Learn
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">✓</span>
                  <span>How to give clear instructions to AI</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">✓</span>
                  <span>Why specific words matter</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-600 font-bold">✓</span>
                  <span>How AI understands what you say</span>
                </li>
              </ul>
            </div>

            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-xl p-4 mb-6">
              <h4 className="font-bold text-yellow-800 mb-2 flex items-center gap-2">
                <Book className="w-5 h-5" />
                AI Concept: Prompts
              </h4>
              <p className="text-yellow-900 text-sm">
                A <strong>prompt</strong> is like a magic spell for AI - it's the instruction you give. 
                The clearer your prompt, the better AI can help you!
              </p>
            </div>

            <button
              onClick={() => setGameState('playing')}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
            >
              Start the Workshop
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Learning Tip */}
          <div className="bg-blue-50 rounded-xl p-4 border-2 border-blue-200">
            <p className="text-blue-900 text-sm text-center">
              💡 <strong>Pro Tip:</strong> Think about how you'd explain something to a friend who can't see what you see!
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Game Complete Screen
  if (gameState === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mb-4 animate-bounce">
              <Award className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              Congratulations! 🎉
            </h1>
            <p className="text-xl text-gray-600">
              You've earned the Word Wizard badge!
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 mb-6">
            <div className="text-center mb-6">
              <div className="inline-block bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full p-6 mb-4">
                <Wand2 className="w-16 h-16 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Word Wizard Badge</h2>
              <p className="text-gray-600">Master of Clear Instructions</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-purple-50 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-purple-600">{score}</div>
                <div className="text-sm text-gray-600">Points Earned</div>
              </div>
              <div className="bg-blue-50 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-blue-600">{completedTasks.length}/3</div>
                <div className="text-sm text-gray-600">Tasks Complete</div>
              </div>
              <div className="bg-green-50 rounded-xl p-4 text-center">
                <div className="text-3xl font-bold text-green-600">100%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-3">What You Learned:</h3>
              <ul className="space-y-2 text-gray-700">
                {tasks.map((task, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span>{task.learningPoint}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start gap-4 bg-blue-50 rounded-xl p-6 mb-6 border-2 border-blue-200">
              <div className="w-12 h-12 bg-blue-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">🤖</span>
              </div>
              <div>
                <p className="text-gray-800 font-medium mb-2">Buddy says:</p>
                <p className="text-gray-700">
                  "Awesome job! You're a natural at giving clear instructions. 
                  But what happens when instructions get confusing? 
                  Let's find out in our next adventure!"
                </p>
              </div>
            </div>

            <button
              onClick={() => window.location.reload()}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              Continue to Game 2: The Confusion Cave
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Main Game Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-lg p-4 mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Magic Word Workshop</h2>
            <p className="text-sm text-gray-600">Task {currentTask + 1} of {tasks.length}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-yellow-50 px-4 py-2 rounded-lg">
              <Star className="w-5 h-5 text-yellow-600" />
              <span className="font-bold text-yellow-700">{score} pts</span>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Left: Workshop Scene */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-purple-200">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              Buddy's Workshop
            </h3>
            
            {/* Workshop Visualization */}
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-xl p-8 mb-4 min-h-[300px] relative">
              {/* Shelf with books */}
              <div className="absolute top-4 left-4 right-4">
                <div className="bg-amber-700 h-2 rounded-full mb-2"></div>
                <div className="flex gap-2 justify-center">
                  <span className="text-3xl">📕</span>
                  <span className="text-3xl">📗</span>
                  <span className="text-3xl">📘</span>
                  <span className="text-3xl">📙</span>
                </div>
              </div>

              {/* Buddy Robot */}
              <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all ${isAnimating ? 'scale-110' : 'scale-100'}`}>
                <div className="text-center">
                  <div className="text-6xl mb-2 animate-pulse">🤖</div>
                  {buddyMessage && (
                    <div className="bg-white rounded-lg px-4 py-2 shadow-lg animate-bounce">
                      <p className="text-sm font-medium text-gray-800">{buddyMessage}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Floor items */}
              <div className="absolute bottom-4 left-4 right-4 flex gap-2 justify-center">
                <span className="text-2xl">🧸</span>
                <span className="text-2xl">🚗</span>
                <span className="text-2xl">✏️</span>
                <span className="text-2xl">🎨</span>
                <span className="text-2xl">⚽</span>
              </div>
            </div>

            {/* Progress indicators */}
            <div className="flex gap-2">
              {tasks.map((_, idx) => (
                <div
                  key={idx}
                  className={`flex-1 h-2 rounded-full ${
                    completedTasks.includes(idx)
                      ? 'bg-green-500'
                      : idx === currentTask
                      ? 'bg-purple-500'
                      : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right: Command Input */}
          <div className="space-y-6">
            {/* Task Instructions */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-blue-200">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                <Book className="w-5 h-5 text-blue-600" />
                Your Mission
              </h3>
              <p className="text-lg text-gray-700 mb-4">
                {currentTaskData.instruction}
              </p>
              
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  <strong>💡 Hint:</strong> Use action words (like "pick up", "find", "sort") 
                  and be specific about what you want Buddy to do!
                </p>
              </div>
            </div>

            {/* Command Input */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border-4 border-green-200">
              <label className="block font-bold text-gray-800 mb-3">
                Type your command for Buddy:
              </label>
              <div className="space-y-3">
                <input
                  type="text"
                  value={userCommand}
                  onChange={(e) => setUserCommand(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your instruction here..."
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-purple-500 focus:outline-none text-lg"
                />
                
                <button
                  onClick={checkCommand}
                  disabled={!userCommand.trim()}
                  className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-3 rounded-xl font-bold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  Send Command
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

              {/* Feedback */}
              {feedback && (
                <div className={`mt-4 p-4 rounded-xl flex items-start gap-3 ${
                  feedback.includes('Try') || feedback.includes('Hmm')
                    ? 'bg-yellow-50 border-2 border-yellow-200'
                    : 'bg-red-50 border-2 border-red-200'
                }`}>
                  <X className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-800">{feedback}</p>
                </div>
              )}
            </div>

            {/* Learning Point */}
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
              <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                Did You Know?
              </h4>
              <p className="text-sm text-gray-700">
                {currentTaskData.learningPoint}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MagicWordWorkshop;