// Game 2 - Word World Game
import React, { useState, useEffect } from 'react';
import { BookOpen, Sparkles, Award, ArrowRight, Check, X, Star, Brain } from 'lucide-react';

const WordWorldGame = () => {
  // Game state management
  const [gamePhase, setGamePhase] = useState('intro'); // intro, pictureMatch, definitionMatch, sentenceBuilder, comprehension, victory
  const [score, setScore] = useState(0);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [completedWords, setCompletedWords] = useState([]);
  const [comprehensionAnswers, setComprehensionAnswers] = useState({});
  const [showBuddyThought, setShowBuddyThought] = useState(true);
  const [floatingWords, setFloatingWords] = useState([]);

  // Word database with pictures, definitions, and sentences
  const wordDatabase = [
    {
      word: "Adventure",
      emoji: "🗺️",
      definition: "An exciting experience or journey",
      exampleSentence: "We went on an ___ to explore the forest.",
      correctSentence: "We went on an adventure to explore the forest.",
      category: "action"
    },
    {
      word: "Curious",
      emoji: "🔍",
      definition: "Wanting to know or learn about something",
      exampleSentence: "The ___ cat explored every corner of the house.",
      correctSentence: "The curious cat explored every corner of the house.",
      category: "emotion"
    },
    {
      word: "Bright",
      emoji: "☀️",
      definition: "Giving out strong light; very intelligent",
      exampleSentence: "The sun is very ___ today.",
      correctSentence: "The sun is very bright today.",
      category: "description"
    },
    {
      word: "Friend",
      emoji: "🤝",
      definition: "A person you like and enjoy spending time with",
      exampleSentence: "My best ___ and I play together every day.",
      correctSentence: "My best friend and I play together every day.",
      category: "relationship"
    },
    {
      word: "Discover",
      emoji: "💡",
      definition: "To find or learn something for the first time",
      exampleSentence: "Scientists ___ new things every day.",
      correctSentence: "Scientists discover new things every day.",
      category: "action"
    },
    {
      word: "Happy",
      emoji: "😊",
      definition: "Feeling or showing pleasure or joy",
      exampleSentence: "I feel ___ when I play with my friends.",
      correctSentence: "I feel happy when I play with my friends.",
      category: "emotion"
    },
    {
      word: "Imagine",
      emoji: "🌈",
      definition: "To form pictures or ideas in your mind",
      exampleSentence: "Can you ___ what it's like to fly?",
      correctSentence: "Can you imagine what it's like to fly?",
      category: "thinking"
    },
    {
      word: "Knowledge",
      emoji: "📚",
      definition: "Information and understanding about a subject",
      exampleSentence: "Reading books gives us ___.",
      correctSentence: "Reading books gives us knowledge.",
      category: "learning"
    },
    {
      word: "Creative",
      emoji: "🎨",
      definition: "Using imagination to make new things",
      exampleSentence: "She is very ___ and loves to draw.",
      correctSentence: "She is very creative and loves to draw.",
      category: "description"
    },
    {
      word: "Question",
      emoji: "❓",
      definition: "Something you ask to get information",
      exampleSentence: "I have a ___ about how stars shine.",
      correctSentence: "I have a question about how stars shine.",
      category: "communication"
    },
    {
      word: "Mystery",
      emoji: "🔮",
      definition: "Something that is difficult to understand or explain",
      exampleSentence: "The old house was full of ___.",
      correctSentence: "The old house was full of mystery.",
      category: "concept"
    },
    {
      word: "Brave",
      emoji: "🦁",
      definition: "Ready to face danger or difficult situations",
      exampleSentence: "The ___ knight protected the village.",
      correctSentence: "The brave knight protected the village.",
      category: "emotion"
    },
    {
      word: "Explore",
      emoji: "🧭",
      definition: "To travel around an area to learn about it",
      exampleSentence: "Let's ___ the library together!",
      correctSentence: "Let's explore the library together!",
      category: "action"
    },
    {
      word: "Wonder",
      emoji: "✨",
      definition: "To think about something with curiosity",
      exampleSentence: "I ___ how AI learns new things.",
      correctSentence: "I wonder how AI learns new things.",
      category: "thinking"
    },
    {
      word: "Smart",
      emoji: "🧠",
      definition: "Having or showing intelligence",
      exampleSentence: "You are very ___ to learn about AI!",
      correctSentence: "You are very smart to learn about AI!",
      category: "description"
    }
  ];

  // Comprehension questions
  const comprehensionQuestions = [
    {
      question: "What does Natural Language Processing (NLP) help AI do?",
      options: [
        "Make robots walk",
        "Understand and work with human language",
        "Draw pictures",
        "Play music"
      ],
      correct: 1,
      explanation: "NLP helps AI read, understand, and process human language—just like you're reading right now!"
    },
    {
      question: "When AI learns a new word, what does it need to understand?",
      options: [
        "Only how to spell it",
        "Just the picture",
        "The meaning, usage, and context",
        "Nothing at all"
      ],
      correct: 2,
      explanation: "AI needs to understand meaning, how to use words in sentences, and the context—just like you learned in this game!"
    },
    {
      question: "How is AI learning words similar to how you learn?",
      options: [
        "AI learns by seeing examples and practicing",
        "AI is born knowing everything",
        "AI doesn't need to learn",
        "AI only memorizes without understanding"
      ],
      correct: 0,
      explanation: "AI learns by seeing many examples and practicing, just like you do when you learn new words!"
    },
    {
      question: "What can AI do once it understands words?",
      options: [
        "Only repeat them back",
        "Read stories, answer questions, and have conversations",
        "Forget them immediately",
        "Nothing useful"
      ],
      correct: 1,
      explanation: "When AI understands language, it can read, comprehend, answer questions, and even chat with you!"
    },
    {
      question: "Why is it important for AI to understand context (how words are used)?",
      options: [
        "It's not important",
        "So AI can know if 'bright' means smart or shiny",
        "Only to confuse people",
        "AI doesn't use context"
      ],
      correct: 1,
      explanation: "Context helps AI understand different meanings—like 'bright' can mean intelligent or full of light!"
    }
  ];

  // Initialize floating words animation
  useEffect(() => {
    const words = wordDatabase.map((w, i) => ({
      text: w.word,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      delay: i * 0.5
    }));
    setFloatingWords(words);
  }, []);

  // Get shuffled options for matching
  const getShuffledOptions = (correctIndex, type) => {
    const options = [...wordDatabase];
    const correct = options[correctIndex];
    options.splice(correctIndex, 1);
    
    // Get 3 random wrong answers
    const shuffled = options.sort(() => Math.random() - 0.5).slice(0, 3);
    shuffled.push(correct);
    
    return shuffled.sort(() => Math.random() - 0.5).map(w => 
      type === 'picture' ? { emoji: w.emoji, word: w.word } : 
      type === 'definition' ? { definition: w.definition, word: w.word } : w
    );
  };

  // Handle answer selection
  const handleAnswerSelect = (answer, isCorrect) => {
    setSelectedAnswer(answer);
    
    if (isCorrect) {
      setFeedback('correct');
      setScore(score + 10);
      
      setTimeout(() => {
        if (gamePhase === 'pictureMatch' && !completedWords.includes(currentWordIndex)) {
          setCompletedWords([...completedWords, currentWordIndex]);
        }
        
        if (currentWordIndex < 14) {
          setCurrentWordIndex(currentWordIndex + 1);
        } else {
          // Move to next phase
          if (gamePhase === 'pictureMatch') {
            setGamePhase('definitionMatch');
            setCurrentWordIndex(0);
            setCompletedWords([]);
          } else if (gamePhase === 'definitionMatch') {
            setGamePhase('sentenceBuilder');
            setCurrentWordIndex(0);
          } else if (gamePhase === 'sentenceBuilder') {
            setGamePhase('comprehension');
          }
        }
        
        setSelectedAnswer(null);
        setFeedback('');
      }, 1500);
    } else {
      setFeedback('incorrect');
      setTimeout(() => {
        setSelectedAnswer(null);
        setFeedback('');
      }, 1500);
    }
  };

  // Handle comprehension answers
  const handleComprehensionAnswer = (questionIndex, answerIndex) => {
    const newAnswers = { ...comprehensionAnswers, [questionIndex]: answerIndex };
    setComprehensionAnswers(newAnswers);
    
    // Check if all questions answered
    if (Object.keys(newAnswers).length === 5) {
      // Calculate comprehension score
      let correctCount = 0;
      comprehensionQuestions.forEach((q, i) => {
        if (newAnswers[i] === q.correct) correctCount++;
      });
      
      setScore(score + correctCount * 20);
      
      setTimeout(() => {
        setGamePhase('victory');
      }, 1000);
    }
  };

  // Intro Screen
  if (gamePhase === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-8 relative overflow-hidden">
        {/* Floating magical words background */}
        {floatingWords.map((fw, i) => (
          <div
            key={i}
            className="absolute text-white text-opacity-10 text-2xl font-bold pointer-events-none animate-float"
            style={{
              left: `${fw.x}%`,
              top: `${fw.y}%`,
              animationDelay: `${fw.delay}s`,
              animationDuration: '6s'
            }}
          >
            {fw.text}
          </div>
        ))}

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <BookOpen className="w-16 h-16 text-yellow-300 animate-bounce" />
              <Sparkles className="w-12 h-12 text-pink-300 animate-pulse" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-2">Word World Welcome</h1>
            <p className="text-xl text-blue-200">The Magical Library of Language</p>
          </div>

          {/* Buddy's Introduction */}
          <div className="bg-white bg-opacity-95 rounded-2xl shadow-2xl p-8 mb-6">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-4xl animate-pulse">
                🤖
              </div>
              <div className="flex-1">
                <div className="bg-blue-50 rounded-lg p-4 relative">
                  <div className="absolute -left-2 top-4 w-4 h-4 bg-blue-50 transform rotate-45"></div>
                  <p className="text-lg text-gray-800 leading-relaxed">
                    "Welcome to the Word World! I'm Buddy, and I need your help learning how words work. 
                    Words are magical—they let us communicate, share ideas, and understand each other!"
                  </p>
                </div>
              </div>
            </div>

            {/* AI Concept Explanation */}
            <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-6 mb-6 border-2 border-purple-300">
              <div className="flex items-center gap-3 mb-3">
                <Brain className="w-8 h-8 text-purple-600" />
                <h3 className="text-2xl font-bold text-purple-900">What You'll Learn About AI</h3>
              </div>
              <p className="text-lg text-gray-800 leading-relaxed">
                <strong>Natural Language Processing (NLP)</strong> means AI can read, understand, and work 
                with human language—just like you're reading this right now! AI learns words by seeing them 
                paired with meanings, just like you learned to read.
              </p>
            </div>

            {/* Mission Briefing */}
            <div className="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-300">
              <h3 className="text-2xl font-bold text-yellow-900 mb-3 flex items-center gap-2">
                <Star className="w-6 h-6" />
                Your Mission
              </h3>
              <ul className="space-y-2 text-gray-800">
                <li className="flex items-start gap-2">
                  <span className="text-2xl">1️⃣</span>
                  <span><strong>Picture Match:</strong> Help Buddy connect 15 words to their pictures</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">2️⃣</span>
                  <span><strong>Definition Match:</strong> Match words to their meanings</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">3️⃣</span>
                  <span><strong>Sentence Builder:</strong> Use words correctly in sentences</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">4️⃣</span>
                  <span><strong>Comprehension Test:</strong> Answer 5 questions about how AI learns language</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Start Button */}
          <button
            onClick={() => setGamePhase('pictureMatch')}
            className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-6 rounded-xl text-2xl font-bold hover:from-green-600 hover:to-blue-600 transform hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-3"
          >
            Begin Word Adventure
            <ArrowRight className="w-8 h-8" />
          </button>
        </div>

        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(5deg); }
          }
          .animate-float {
            animation: float 6s ease-in-out infinite;
          }
        `}</style>
      </div>
    );
  }

  // Picture Matching Phase
  if (gamePhase === 'pictureMatch') {
    const currentWord = wordDatabase[currentWordIndex];
    const options = getShuffledOptions(currentWordIndex, 'picture');

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Header */}
          <div className="bg-white bg-opacity-95 rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-3xl font-bold text-purple-900">📸 Picture Match</h2>
                <p className="text-gray-600">Match the word to its picture</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-blue-600">{score}</div>
                <div className="text-sm text-gray-600">points</div>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${((currentWordIndex + 1) / 15) * 100}%` }}
              ></div>
            </div>
            <p className="text-center mt-2 text-gray-700 font-semibold">
              Word {currentWordIndex + 1} of 15
            </p>
          </div>

          {/* Buddy's Thought */}
          {showBuddyThought && (
            <div className="bg-blue-50 rounded-xl p-4 mb-6 flex items-center gap-3 animate-pulse">
              <div className="text-4xl">🤖</div>
              <p className="text-gray-800">
                "I'm learning that words have pictures! Can you help me match <strong>{currentWord.word}</strong>?"
              </p>
            </div>
          )}

          {/* Word Display */}
          <div className="bg-white rounded-2xl shadow-2xl p-12 mb-6">
            <div className="text-center">
              <h3 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600 mb-2">
                {currentWord.word}
              </h3>
              <p className="text-gray-600 text-lg">Which picture represents this word?</p>
            </div>
          </div>

          {/* Options Grid */}
          <div className="grid grid-cols-2 gap-6">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option.emoji, option.word === currentWord.word)}
                disabled={selectedAnswer !== null}
                className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all ${
                  selectedAnswer === option.emoji
                    ? feedback === 'correct'
                      ? 'ring-4 ring-green-500 bg-green-50'
                      : 'ring-4 ring-red-500 bg-red-50'
                    : ''
                }`}
              >
                <div className="text-9xl mb-4 text-center">{option.emoji}</div>
                {selectedAnswer === option.emoji && (
                  <div className="text-center">
                    {feedback === 'correct' ? (
                      <div className="flex items-center justify-center gap-2 text-green-600 font-bold">
                        <Check className="w-6 h-6" />
                        Correct!
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2 text-red-600 font-bold">
                        <X className="w-6 h-6" />
                        Try Again
                      </div>
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Definition Matching Phase
  if (gamePhase === 'definitionMatch') {
    const currentWord = wordDatabase[currentWordIndex];
    const options = getShuffledOptions(currentWordIndex, 'definition');

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-900 via-teal-900 to-blue-900 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Header */}
          <div className="bg-white bg-opacity-95 rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-3xl font-bold text-teal-900">📖 Definition Match</h2>
                <p className="text-gray-600">Match the word to its meaning</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-teal-600">{score}</div>
                <div className="text-sm text-gray-600">points</div>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-gradient-to-r from-teal-500 to-blue-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${((currentWordIndex + 1) / 15) * 100}%` }}
              ></div>
            </div>
            <p className="text-center mt-2 text-gray-700 font-semibold">
              Word {currentWordIndex + 1} of 15
            </p>
          </div>

          {/* Buddy's Thought */}
          <div className="bg-teal-50 rounded-xl p-4 mb-6 flex items-center gap-3">
            <div className="text-4xl">🤖</div>
            <p className="text-gray-800">
              "Now I need to understand what <strong>{currentWord.word}</strong> means!"
            </p>
          </div>

          {/* Word Display */}
          <div className="bg-white rounded-2xl shadow-2xl p-12 mb-6">
            <div className="text-center">
              <div className="text-7xl mb-4">{currentWord.emoji}</div>
              <h3 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-blue-600 mb-4">
                {currentWord.word}
              </h3>
              <p className="text-gray-600 text-lg">What does this word mean?</p>
            </div>
          </div>

          {/* Definition Options */}
          <div className="space-y-4">
            {options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerSelect(option.definition, option.word === currentWord.word)}
                disabled={selectedAnswer !== null}
                className={`w-full bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transform hover:scale-102 transition-all text-left ${
                  selectedAnswer === option.definition
                    ? feedback === 'correct'
                      ? 'ring-4 ring-green-500 bg-green-50'
                      : 'ring-4 ring-red-500 bg-red-50'
                    : ''
                }`}
              >
                <p className="text-lg text-gray-800">{option.definition}</p>
                {selectedAnswer === option.definition && (
                  <div className="mt-3 flex items-center gap-2">
                    {feedback === 'correct' ? (
                      <span className="flex items-center gap-2 text-green-600 font-bold">
                        <Check className="w-5 h-5" />
                        Perfect! That's the right meaning!
                      </span>
                    ) : (
                      <span className="flex items-center gap-2 text-red-600 font-bold">
                        <X className="w-5 h-5" />
                        Not quite, try another!
                      </span>
                    )}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Sentence Builder Phase
  if (gamePhase === 'sentenceBuilder') {
    const currentWord = wordDatabase[currentWordIndex];

    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-900 via-red-900 to-pink-900 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Progress Header */}
          <div className="bg-white bg-opacity-95 rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h2 className="text-3xl font-bold text-orange-900">✍️ Sentence Builder</h2>
                <p className="text-gray-600">Complete the sentence with the right word</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-orange-600">{score}</div>
                <div className="text-sm text-gray-600">points</div>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div 
                className="bg-gradient-to-r from-orange-500 to-pink-500 h-4 rounded-full transition-all duration-500"
                style={{ width: `${((currentWordIndex + 1) / 15) * 100}%` }}
              ></div>
            </div>
            <p className="text-center mt-2 text-gray-700 font-semibold">
              Sentence {currentWordIndex + 1} of 15
            </p>
          </div>

          {/* Buddy's Thought */}
          <div className="bg-orange-50 rounded-xl p-4 mb-6 flex items-center gap-3">
            <div className="text-4xl">🤖</div>
            <p className="text-gray-800">
              "Now let me try using <strong>{currentWord.word}</strong> in a sentence!"
            </p>
          </div>

          {/* Word Card */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6">
            <div className="text-center mb-6">
              <div className="text-6xl mb-3">{currentWord.emoji}</div>
              <h3 className="text-4xl font-bold text-orange-900 mb-2">{currentWord.word}</h3>
              <p className="text-gray-600 italic">{currentWord.definition}</p>
            </div>
          </div>

          {/* Sentence Completion */}
          <div className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-2xl p-8 shadow-xl">
            <p className="text-2xl text-gray-800 leading-relaxed mb-6 text-center">
              {currentWord.exampleSentence.split('___').map((part, i, arr) => (
                <span key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="inline-block mx-2 px-6 py-2 bg-white rounded-lg border-2 border-dashed border-orange-400">
                      <span className="text-orange-600 font-bold">___</span>
                    </span>
                  )}
                </span>
              ))}
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => handleAnswerSelect(currentWord.word, true)}
                disabled={selectedAnswer !== null}
                className={`px-8 py-4 rounded-xl text-xl font-bold shadow-lg transform hover:scale-105 transition-all ${
                  selectedAnswer === currentWord.word
                    ? 'bg-green-500 text-white ring-4 ring-green-300'
                    : 'bg-white text-orange-900 hover:bg-orange-50'
                }`}
              >
                {currentWord.word}
              </button>
            </div>

            {selectedAnswer && feedback === 'correct' && (
              <div className="mt-6 bg-green-50 rounded-xl p-4 border-2 border-green-300">
                <p className="text-green-800 text-center font-semibold flex items-center justify-center gap-2">
                  <Check className="w-6 h-6" />
                  Perfect! "{currentWord.correctSentence}"
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Comprehension Test Phase
  if (gamePhase === 'comprehension') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 p-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="bg-white bg-opacity-95 rounded-xl p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-bold text-indigo-900">🧠 Comprehension Test</h2>
                <p className="text-gray-600">Show what you learned about AI and language!</p>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-indigo-600">{score}</div>
                <div className="text-sm text-gray-600">points</div>
              </div>
            </div>
          </div>

          {/* Buddy's Encouragement */}
          <div className="bg-indigo-50 rounded-xl p-4 mb-6 flex items-center gap-3">
            <div className="text-4xl">🤖</div>
            <p className="text-gray-800">
              "You've taught me so much! Now let's see what YOU learned about how AI understands language!"
            </p>
          </div>

          {/* Questions */}
          <div className="space-y-6">
            {comprehensionQuestions.map((q, qIndex) => (
              <div key={qIndex} className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Question {qIndex + 1}: {q.question}
                </h3>
                <div className="space-y-3">
                  {q.options.map((option, oIndex) => {
                    const isSelected = comprehensionAnswers[qIndex] === oIndex;
                    const isCorrect = oIndex === q.correct;
                    const showResult = comprehensionAnswers[qIndex] !== undefined;

                    return (
                      <button
                        key={oIndex}
                        onClick={() => handleComprehensionAnswer(qIndex, oIndex)}
                        disabled={comprehensionAnswers[qIndex] !== undefined}
                        className={`w-full text-left p-4 rounded-xl transition-all ${
                          !showResult
                            ? 'bg-gray-50 hover:bg-indigo-50 border-2 border-gray-200 hover:border-indigo-300'
                            : isSelected && isCorrect
                            ? 'bg-green-50 border-2 border-green-500'
                            : isSelected && !isCorrect
                            ? 'bg-red-50 border-2 border-red-500'
                            : isCorrect
                            ? 'bg-green-50 border-2 border-green-300'
                            : 'bg-gray-50 border-2 border-gray-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {showResult && isCorrect && <Check className="w-5 h-5 text-green-600" />}
                          {showResult && isSelected && !isCorrect && <X className="w-5 h-5 text-red-600" />}
                          <span className={showResult && isCorrect ? 'font-bold text-green-800' : 'text-gray-800'}>
                            {option}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
                {comprehensionAnswers[qIndex] !== undefined && (
                  <div className="mt-4 bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                    <p className="text-blue-900">
                      <strong>💡 Explanation:</strong> {q.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Victory Screen
  if (gamePhase === 'victory') {
    const finalScore = score;
    const maxScore = 550; // 15 words × 10 (pictures) + 15 × 10 (definitions) + 15 × 10 (sentences) + 5 × 20 (comprehension)

    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-400 via-orange-400 to-pink-500 p-8 relative overflow-hidden">
        {/* Celebration particles */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute text-4xl animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            >
              {['⭐', '🎉', '📚', '✨', '🏆'][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Victory Header */}
          <div className="text-center mb-8 animate-bounce">
            <Award className="w-32 h-32 text-yellow-300 mx-auto mb-4 drop-shadow-2xl" />
            <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-lg">
              🎊 Congratulations! 🎊
            </h1>
            <p className="text-3xl text-white font-semibold">You're a Word Wizard!</p>
          </div>

          {/* Badge Display */}
          <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
            <div className="text-center mb-6">
              <div className="inline-block bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full p-8 shadow-xl mb-4">
                <BookOpen className="w-24 h-24 text-white" />
              </div>
              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-2">
                Word Wizard Apprentice
              </h2>
              <p className="text-gray-600 text-lg">Achievement Unlocked!</p>
            </div>

            {/* Score Display */}
            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-6">
              <div className="text-center">
                <p className="text-gray-700 text-lg mb-2">Final Score</p>
                <p className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">
                  {finalScore}
                </p>
                <p className="text-gray-600 mt-2">out of {maxScore} points</p>
              </div>
            </div>

            {/* Buddy's Congratulations */}
            <div className="bg-blue-50 rounded-2xl p-6 mb-6 border-2 border-blue-200">
              <div className="flex items-start gap-4">
                <div className="text-5xl">🤖</div>
                <div className="flex-1">
                  <p className="text-lg text-gray-800 leading-relaxed mb-4">
                    "Wow! You taught me so much about words! Now I understand that words have pictures, 
                    meanings, and can be used in sentences. Thanks to you, I can understand language better!"
                  </p>
                  <p className="text-gray-700 font-semibold">
                    You completed all missions:
                  </p>
                  <ul className="mt-2 space-y-2">
                    <li className="flex items-center gap-2 text-green-700">
                      <Check className="w-5 h-5" />
                      ✅ Matched 15 words to pictures
                    </li>
                    <li className="flex items-center gap-2 text-green-700">
                      <Check className="w-5 h-5" />
                      ✅ Learned 15 definitions
                    </li>
                    <li className="flex items-center gap-2 text-green-700">
                      <Check className="w-5 h-5" />
                      ✅ Built 15 sentences
                    </li>
                    <li className="flex items-center gap-2 text-green-700">
                      <Check className="w-5 h-5" />
                      ✅ Passed comprehension test
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* What You Learned */}
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-6 border-2 border-green-200">
              <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Brain className="w-8 h-8 text-green-600" />
                What You Learned About AI
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-2xl">🔤</span>
                  <span>AI uses <strong>Natural Language Processing (NLP)</strong> to understand human language</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">📖</span>
                  <span>AI learns words by seeing them paired with meanings and examples</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">💬</span>
                  <span>AI needs context to understand how words are used in different situations</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-2xl">🧠</span>
                  <span>Just like you, AI learns through practice and examples!</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Next Adventure Button */}
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="text-5xl">🤖</div>
              <div className="flex-1">
                <p className="text-xl text-gray-800 leading-relaxed">
                  "I know words now! But how do words work together? Let's build sentences at the 
                  <strong className="text-blue-600"> Sentence Construction Site</strong>!"
                </p>
              </div>
            </div>
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-6 rounded-xl text-2xl font-bold hover:from-blue-600 hover:to-purple-600 transform hover:scale-105 transition-all shadow-lg flex items-center justify-center gap-3">
              Continue to Game 15
              <ArrowRight className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default WordWorldGame;