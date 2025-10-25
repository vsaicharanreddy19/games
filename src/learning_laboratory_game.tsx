// Game 3 - Learning Laboratory Game
import React, { useState, useEffect } from 'react';
import { Brain, Check, X, Star, Award, ArrowRight, Sparkles, Camera, Leaf, Mail, GraduationCap, Lightbulb } from 'lucide-react';

const LearningLaboratory = () => {
  const [gameState, setGameState] = useState('intro');
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [trainingPhase, setTrainingPhase] = useState(true);
  const [trainingData, setTrainingData] = useState([]);
  const [testResults, setTestResults] = useState([]);
  const [score, setScore] = useState(0);
  const [buddyConfidence, setBuddyConfidence] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [showCelebration, setShowCelebration] = useState(false);

  const challenges = [
    {
      id: 1,
      title: "Cat vs Dog Classifier",
      icon: Camera,
      description: "Teach Buddy to identify cats and dogs",
      trainingItems: [
        { id: 1, type: 'cat', emoji: '🐱', label: 'Cat', features: 'Pointy ears, whiskers' },
        { id: 2, type: 'cat', emoji: '😺', label: 'Cat', features: 'Small, meows' },
        { id: 3, type: 'cat', emoji: '😸', label: 'Cat', features: 'Independent, climbs' },
        { id: 4, type: 'cat', emoji: '😻', label: 'Cat', features: 'Purrs, agile' },
        { id: 5, type: 'cat', emoji: '🐈', label: 'Cat', features: 'Sharp claws, hunter' },
        { id: 6, type: 'dog', emoji: '🐶', label: 'Dog', features: 'Floppy ears, barks' },
        { id: 7, type: 'dog', emoji: '🐕', label: 'Dog', features: 'Loyal, wags tail' },
        { id: 8, type: 'dog', emoji: '🦮', label: 'Dog', features: 'Friendly, plays fetch' },
        { id: 9, type: 'dog', emoji: '🐩', label: 'Dog', features: 'Energetic, social' },
        { id: 10, type: 'dog', emoji: '🐕‍🦺', label: 'Dog', features: 'Protective, runs fast' }
      ],
      testItems: [
        { id: 11, type: 'cat', emoji: '🐈‍⬛', correct: 'cat' },
        { id: 12, type: 'dog', emoji: '🌭', correct: 'dog' },
        { id: 13, type: 'cat', emoji: '😾', correct: 'cat' }
      ],
      explanation: "AI learns patterns from examples - cats have pointy ears and whiskers, dogs have floppy ears and bark!"
    },
    {
      id: 2,
      title: "Plant Health Detector",
      icon: Leaf,
      description: "Teach Buddy to diagnose plant health",
      trainingItems: [
        { id: 1, type: 'healthy', emoji: '🌱', label: 'Healthy', features: 'Green leaves, strong stem' },
        { id: 2, type: 'healthy', emoji: '🌿', label: 'Healthy', features: 'Vibrant color, growing' },
        { id: 3, type: 'healthy', emoji: '🍀', label: 'Healthy', features: 'Full leaves, upright' },
        { id: 4, type: 'healthy', emoji: '🌾', label: 'Healthy', features: 'Tall, flourishing' },
        { id: 5, type: 'healthy', emoji: '🌳', label: 'Healthy', features: 'Strong, lush' },
        { id: 6, type: 'unhealthy', emoji: '🥀', label: 'Unhealthy', features: 'Wilted, brown edges' },
        { id: 7, type: 'unhealthy', emoji: '🍂', label: 'Unhealthy', features: 'Drooping, yellow' },
        { id: 8, type: 'unhealthy', emoji: '🍁', label: 'Unhealthy', features: 'Spots, dying' },
        { id: 9, type: 'unhealthy', emoji: '🌵', label: 'Unhealthy', features: 'Dry, shriveled' },
        { id: 10, type: 'unhealthy', emoji: '🪴', label: 'Unhealthy', features: 'Pale, weak' }
      ],
      testItems: [
        { id: 11, type: 'healthy', emoji: '🌲', correct: 'healthy' },
        { id: 12, type: 'unhealthy', emoji: '🍃', correct: 'unhealthy' },
        { id: 13, type: 'healthy', emoji: '🌻', correct: 'healthy' }
      ],
      explanation: "By seeing many examples, AI learns what healthy plants look like vs unhealthy ones!"
    },
    {
      id: 3,
      title: "Spam Message Filter",
      icon: Mail,
      description: "Teach Buddy to filter spam messages",
      trainingItems: [
        { id: 1, type: 'real', emoji: '📧', label: 'Real', features: 'From: Mom - Dinner tonight?' },
        { id: 2, type: 'real', emoji: '💌', label: 'Real', features: 'From: Teacher - Homework due' },
        { id: 3, type: 'real', emoji: '📬', label: 'Real', features: 'From: Friend - Want to play?' },
        { id: 4, type: 'real', emoji: '📨', label: 'Real', features: 'From: Dad - Pick you up at 5' },
        { id: 5, type: 'real', emoji: '📩', label: 'Real', features: 'From: Coach - Practice Monday' },
        { id: 6, type: 'spam', emoji: '🚫', label: 'Spam', features: 'WIN FREE MONEY NOW!!!' },
        { id: 7, type: 'spam', emoji: '⚠️', label: 'Spam', features: 'Click here for prize!' },
        { id: 8, type: 'spam', emoji: '❌', label: 'Spam', features: 'You won lottery! Send info' },
        { id: 9, type: 'spam', emoji: '🛑', label: 'Spam', features: 'URGENT: Click immediately' },
        { id: 10, type: 'spam', emoji: '⛔', label: 'Spam', features: 'Free iPhone! Act now!' }
      ],
      testItems: [
        { id: 11, type: 'spam', emoji: '💰', correct: 'spam', features: 'Make $1000 today!!!' },
        { id: 12, type: 'real', emoji: '📮', correct: 'real', features: 'From: Grandma - Love you!' },
        { id: 13, type: 'spam', emoji: '🎁', correct: 'spam', features: 'CLAIM YOUR PRIZE NOW' }
      ],
      explanation: "AI learns to recognize spam patterns like ALL CAPS, urgent language, and too-good offers!"
    }
  ];

  const challenge = challenges[currentChallenge];

  useEffect(() => {
    if (trainingData.length > 0) {
      const confidence = Math.min(100, (trainingData.length / challenge.trainingItems.length) * 100);
      setBuddyConfidence(Math.round(confidence));
    }
  }, [trainingData, challenge]);

  const handleTrainingSelect = (item) => {
    if (!trainingData.find(d => d.id === item.id)) {
      const newTrainingData = [...trainingData, item];
      setTrainingData(newTrainingData);
      setSelectedItem(item.id);
      setFeedback(`Great! Buddy learned: "${item.label}" has ${item.features}`);
      
      setTimeout(() => {
        setSelectedItem(null);
        setFeedback('');
      }, 2000);

      if (newTrainingData.length >= challenge.trainingItems.length) {
        setTimeout(() => {
          setTrainingPhase(false);
          setFeedback('');
        }, 2500);
      }
    }
  };

  const handleTestSelect = (item, prediction) => {
    const isCorrect = prediction === item.correct;
    const newResults = [...testResults, { item, prediction, isCorrect }];
    setTestResults(newResults);
    
    if (isCorrect) {
      setScore(score + 1);
      setFeedback('✨ Correct! Buddy learned well!');
    } else {
      setFeedback(`❌ Oops! It was a ${item.correct}, not ${prediction}`);
    }

    setTimeout(() => setFeedback(''), 2000);

    if (newResults.length >= challenge.testItems.length) {
      const challengeScore = newResults.filter(r => r.isCorrect).length;
      if (challengeScore >= 2) {
        setTimeout(() => handleChallengeComplete(), 1500);
      } else {
        setTimeout(() => {
          setFeedback('Need more practice! Try again.');
          setTimeout(() => resetChallenge(), 2000);
        }, 1500);
      }
    }
  };

  const handleChallengeComplete = () => {
    if (currentChallenge < challenges.length - 1) {
      setShowCelebration(true);
      setTimeout(() => {
        setShowCelebration(false);
        setCurrentChallenge(currentChallenge + 1);
        resetChallenge();
      }, 3000);
    } else {
      setGameState('complete');
    }
  };

  const resetChallenge = () => {
    setTrainingPhase(true);
    setTrainingData([]);
    setTestResults([]);
    setSelectedItem(null);
    setBuddyConfidence(0);
  };

  if (gameState === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-purple-200">
            <div className="text-center mb-8">
              <div className="inline-block bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-6 mb-4">
                <Brain className="w-20 h-20 text-white" />
              </div>
              <h1 className="text-5xl font-bold text-gray-800 mb-4">
                🧪 Learning Laboratory
              </h1>
              <p className="text-xl text-gray-600 italic">
                "Where Buddy learns from examples, not instructions!"
              </p>
            </div>

            <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Lightbulb className="w-8 h-8 text-yellow-500" />
                The Big Idea: Machine Learning
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                Machine Learning means AI learns from <strong>examples</strong>, not just programming!
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Think about it: You learned that stoves are hot from <strong>experience</strong>, not because someone programmed you. That's exactly how AI learns too!
              </p>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8 rounded-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-3">Your Mission:</h3>
              <div className="space-y-2 text-gray-700">
                <p className="flex items-start gap-2">
                  <span className="font-bold">1.</span>
                  <span>Show Buddy 5 cats and 5 dogs - Can he identify new ones?</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="font-bold">2.</span>
                  <span>Show healthy vs unhealthy plants - Can he diagnose new plants?</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="font-bold">3.</span>
                  <span>Show spam vs real messages - Can he filter new messages?</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => setGameState('playing')}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-2xl font-bold py-6 rounded-2xl hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-3"
            >
              Start Teaching Buddy! <ArrowRight className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-orange-50 to-pink-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-yellow-300 text-center">
            <div className="mb-8">
              <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full p-8 mb-6 animate-bounce">
                <GraduationCap className="w-24 h-24 text-white" />
              </div>
              <h1 className="text-6xl font-bold text-gray-800 mb-4">
                🎓 Training Complete!
              </h1>
              <p className="text-3xl font-bold text-orange-600 mb-4">
                You Earned: "Training Teacher" Badge!
              </p>
            </div>

            <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-2xl p-8 mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">What You Taught Buddy:</h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 shadow-lg">
                  <Camera className="w-12 h-12 text-purple-500 mx-auto mb-2" />
                  <p className="font-bold text-gray-800">Cat vs Dog</p>
                  <p className="text-sm text-gray-600">Image Classification</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-lg">
                  <Leaf className="w-12 h-12 text-green-500 mx-auto mb-2" />
                  <p className="font-bold text-gray-800">Plant Health</p>
                  <p className="text-sm text-gray-600">Pattern Recognition</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-lg">
                  <Mail className="w-12 h-12 text-blue-500 mx-auto mb-2" />
                  <p className="font-bold text-gray-800">Spam Filter</p>
                  <p className="text-sm text-gray-600">Text Classification</p>
                </div>
              </div>
              <div className="text-left bg-white rounded-xl p-6 shadow-inner">
                <h3 className="text-xl font-bold text-gray-800 mb-3">🧠 Key Lesson:</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  <strong>Machine Learning = Learning from Examples</strong>
                  <br />
                  The more examples Buddy sees, the better he gets at recognizing patterns. 
                  Just like you learned to ride a bike by practicing, not by memorizing instructions!
                </p>
              </div>
            </div>

            <div className="bg-blue-50 border-l-4 border-blue-400 p-6 rounded-lg mb-8">
              <p className="text-xl text-gray-800 font-semibold mb-2">
                💭 Buddy's Question:
              </p>
              <p className="text-lg text-gray-700 italic">
                "I learned from examples! But how many examples do I need? Let's discover at Data Mountain!"
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-2xl p-6 mb-6">
              <p className="text-2xl font-bold mb-2">Final Score: {score} / 9</p>
              <p className="text-lg">Training Sessions Completed: 3/3</p>
            </div>

            <button
              onClick={() => window.location.reload()}
              className="w-full bg-gradient-to-r from-green-500 to-blue-500 text-white text-2xl font-bold py-6 rounded-2xl hover:from-green-600 hover:to-blue-600 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-3"
            >
              Next: Data Mountain <ArrowRight className="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const Icon = challenge.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border-2 border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="bg-purple-500 rounded-full p-3">
                <Icon className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Challenge {currentChallenge + 1}/3: {challenge.title}
                </h2>
                <p className="text-gray-600">{challenge.description}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold text-purple-600">{score}</div>
              <div className="text-sm text-gray-600">Score</div>
            </div>
          </div>

          {/* Buddy Confidence Meter */}
          <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-gray-700">🧠 Buddy's Learning Progress:</span>
              <span className="font-bold text-purple-600">{buddyConfidence}%</span>
            </div>
            <div className="bg-white rounded-full h-4 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-full transition-all duration-500"
                style={{ width: `${buddyConfidence}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 mt-2 italic">
              {buddyConfidence < 50 ? "Buddy needs more examples to learn..." : 
               buddyConfidence < 100 ? "Buddy is learning the patterns!" : 
               "Buddy is ready to test his knowledge!"}
            </p>
          </div>
        </div>

        {/* Training Phase */}
        {trainingPhase && (
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-blue-200">
            <div className="text-center mb-6">
              <h3 className="text-3xl font-bold text-gray-800 mb-2">
                📚 Training Phase: Show Buddy Examples
              </h3>
              <p className="text-lg text-gray-600">
                Click on each example to teach Buddy ({trainingData.length}/{challenge.trainingItems.length} shown)
              </p>
            </div>

            <div className="grid grid-cols-5 gap-4">
              {challenge.trainingItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleTrainingSelect(item)}
                  disabled={trainingData.find(d => d.id === item.id)}
                  className={`p-4 rounded-xl border-4 transition-all transform hover:scale-105 ${
                    trainingData.find(d => d.id === item.id)
                      ? 'bg-green-100 border-green-400 opacity-75'
                      : selectedItem === item.id
                      ? 'bg-yellow-100 border-yellow-400 scale-105'
                      : 'bg-white border-gray-300 hover:border-purple-400'
                  }`}
                >
                  <div className="text-6xl mb-2">{item.emoji}</div>
                  <div className={`font-bold px-3 py-1 rounded-full text-sm ${
                    item.type === 'cat' || item.type === 'healthy' || item.type === 'real'
                      ? 'bg-green-200 text-green-800'
                      : 'bg-red-200 text-red-800'
                  }`}>
                    {item.label}
                  </div>
                  <p className="text-xs text-gray-600 mt-2">{item.features}</p>
                  {trainingData.find(d => d.id === item.id) && (
                    <Check className="w-6 h-6 text-green-600 mx-auto mt-2" />
                  )}
                </button>
              ))}
            </div>

            {feedback && (
              <div className="mt-6 bg-blue-100 border-l-4 border-blue-500 p-4 rounded-lg">
                <p className="text-lg font-semibold text-gray-800">{feedback}</p>
              </div>
            )}
          </div>
        )}

        {/* Testing Phase */}
        {!trainingPhase && (
          <div className="bg-white rounded-2xl shadow-lg p-8 border-2 border-green-200">
            <div className="text-center mb-6">
              <h3 className="text-3xl font-bold text-gray-800 mb-2">
                🧪 Testing Phase: Can Buddy Identify New Examples?
              </h3>
              <p className="text-lg text-gray-600">
                Test {testResults.length + 1} of {challenge.testItems.length}
              </p>
            </div>

            <div className="bg-yellow-50 border-2 border-yellow-300 rounded-xl p-6 mb-6">
              <p className="text-lg text-gray-700 text-center font-semibold">
                {challenge.explanation}
              </p>
            </div>

            {testResults.length < challenge.testItems.length ? (
              <div className="max-w-md mx-auto">
                <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-8 mb-6 text-center border-4 border-purple-300">
                  <div className="text-8xl mb-4">
                    {challenge.testItems[testResults.length].emoji}
                  </div>
                  {challenge.testItems[testResults.length].features && (
                    <p className="text-gray-600 italic">
                      {challenge.testItems[testResults.length].features}
                    </p>
                  )}
                </div>

                <p className="text-xl font-bold text-gray-800 mb-4 text-center">
                  What does Buddy think this is?
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {[...new Set(challenge.trainingItems.map(i => i.type))].map((type) => (
                    <button
                      key={type}
                      onClick={() => handleTestSelect(challenge.testItems[testResults.length], type)}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xl font-bold py-6 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all transform hover:scale-105 shadow-lg capitalize"
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <p className="text-2xl font-bold text-gray-800">
                  Testing Complete! Moving to next challenge...
                </p>
              </div>
            )}

            {feedback && (
              <div className={`mt-6 border-l-4 p-4 rounded-lg ${
                feedback.includes('Correct') 
                  ? 'bg-green-100 border-green-500'
                  : 'bg-red-100 border-red-500'
              }`}>
                <p className="text-lg font-semibold text-gray-800">{feedback}</p>
              </div>
            )}
          </div>
        )}

        {/* Celebration */}
        {showCelebration && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-3xl p-12 text-center max-w-lg mx-4 animate-bounce">
              <Star className="w-24 h-24 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Challenge Complete! 🎉
              </h2>
              <p className="text-xl text-gray-600">
                Buddy learned from your examples!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LearningLaboratory;