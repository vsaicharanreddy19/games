// Game 4 - ML Championship Game
import React, { useState, useEffect } from 'react';
import { Trophy, Brain, CheckCircle, XCircle, Star, Award, Zap, Target, TrendingUp, Filter, Database, TestTube, ArrowRight } from 'lucide-react';

const MLChampionshipGame = () => {
  const [currentStage, setCurrentStage] = useState(0);
  const [score, setScore] = useState(0);
  const [stageProgress, setStageProgress] = useState({});
  const [showCelebration, setShowCelebration] = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [feedback, setFeedback] = useState('');

  const stages = [
    {
      id: 1,
      title: "Stage 1: Quality Data Selection",
      icon: Filter,
      description: "Select only high-quality training examples for Buddy",
      challenge: "Click on the good quality data samples (clear, relevant, and labeled correctly)",
      type: "selection",
      items: [
        { id: 1, text: "Clear cat photo labeled 'cat'", quality: "good", emoji: "🐱" },
        { id: 2, text: "Blurry image labeled 'dog'", quality: "bad", emoji: "🌫️" },
        { id: 3, text: "Clear dog photo labeled 'dog'", quality: "good", emoji: "🐕" },
        { id: 4, text: "Random noise labeled 'cat'", quality: "bad", emoji: "📺" },
        { id: 5, text: "Clear bird photo labeled 'bird'", quality: "good", emoji: "🦜" },
        { id: 6, text: "Photo of dog labeled 'cat'", quality: "bad", emoji: "❌" },
        { id: 7, text: "Clear fish photo labeled 'fish'", quality: "good", emoji: "🐟" },
        { id: 8, text: "Dark, unclear image", quality: "bad", emoji: "⬛" }
      ],
      requiredCorrect: 4
    },
    {
      id: 2,
      title: "Stage 2: Sufficient Training Data",
      icon: Database,
      description: "Gather enough examples for Buddy to learn properly",
      challenge: "Collect at least 12 diverse training examples for each category",
      type: "collection",
      categories: ["Fruits", "Vehicles", "Animals"],
      minPerCategory: 12,
      availableExamples: 50
    },
    {
      id: 3,
      title: "Stage 3: Unseen Data Testing",
      icon: TestTube,
      description: "Test Buddy on brand new examples he's never seen",
      challenge: "Evaluate Buddy's predictions on test data",
      type: "evaluation",
      testCases: [
        { input: "New apple photo", expected: "Fruit", buddyGuess: "Fruit", correct: true },
        { input: "New car photo", expected: "Vehicle", buddyGuess: "Vehicle", correct: true },
        { input: "New cat photo", expected: "Animal", buddyGuess: "Vehicle", correct: false },
        { input: "New banana photo", expected: "Fruit", buddyGuess: "Fruit", correct: true },
        { input: "New bike photo", expected: "Vehicle", buddyGuess: "Fruit", correct: false },
        { input: "New dog photo", expected: "Animal", buddyGuess: "Animal", correct: true }
      ]
    },
    {
      id: 4,
      title: "Stage 4: Accurate Predictions",
      icon: Target,
      description: "Make correct predictions on new inputs",
      challenge: "Help Buddy predict the correct category for each item",
      type: "prediction",
      predictions: [
        { item: "🍊 Orange", options: ["Fruit", "Vehicle", "Animal"], correct: "Fruit" },
        { item: "🚂 Train", options: ["Fruit", "Vehicle", "Animal"], correct: "Vehicle" },
        { item: "🐘 Elephant", options: ["Fruit", "Vehicle", "Animal"], correct: "Animal" },
        { item: "🍇 Grapes", options: ["Fruit", "Vehicle", "Animal"], correct: "Fruit" },
        { item: "✈️ Airplane", options: ["Fruit", "Vehicle", "Animal"], correct: "Vehicle" }
      ]
    },
    {
      id: 5,
      title: "Stage 5: Learning from Mistakes",
      icon: TrendingUp,
      description: "Identify errors and improve Buddy's learning",
      challenge: "Find the mistakes and help Buddy learn the correct patterns",
      type: "error-correction",
      mistakes: [
        { input: "🐱 Cat", predicted: "Vehicle", correct: "Animal", reason: "confused-pattern" },
        { input: "🚗 Car", predicted: "Animal", correct: "Vehicle", reason: "similar-shape" },
        { input: "🍎 Apple", predicted: "Animal", correct: "Fruit", reason: "wrong-color" }
      ]
    },
    {
      id: 6,
      title: "Stage 6: Perfect Classification",
      icon: CheckCircle,
      description: "Sort new examples into the right categories",
      challenge: "Classify all items correctly in under 30 seconds!",
      type: "speed-classification",
      items: [
        { emoji: "🍌", name: "Banana", category: "Fruit" },
        { emoji: "🚁", name: "Helicopter", category: "Vehicle" },
        { emoji: "🦁", name: "Lion", category: "Animal" },
        { emoji: "🍓", name: "Strawberry", category: "Fruit" },
        { emoji: "🚲", name: "Bicycle", category: "Vehicle" },
        { emoji: "🐧", name: "Penguin", category: "Animal" },
        { emoji: "🥝", name: "Kiwi", category: "Fruit" },
        { emoji: "🛸", name: "UFO", category: "Vehicle" }
      ],
      timeLimit: 30
    },
    {
      id: 7,
      title: "Stage 7: Real-World Challenge",
      icon: Trophy,
      description: "Solve a complex real-world problem using all ML skills",
      challenge: "Buddy needs to identify healthy vs unhealthy food for school cafeteria",
      type: "real-world",
      scenario: "School Cafeteria AI Assistant",
      task: "Use all your ML skills to build a system that helps students make healthy food choices"
    }
  ];

  // Stage 1: Quality Data Selection
  const Stage1Component = () => {
    const [selected, setSelected] = useState([]);
    
    const handleSelect = (item) => {
      if (selected.find(s => s.id === item.id)) {
        setSelected(selected.filter(s => s.id !== item.id));
      } else {
        setSelected([...selected, item]);
      }
    };

    const checkAnswers = () => {
      const correctSelections = selected.filter(s => s.quality === 'good').length;
      const incorrectSelections = selected.filter(s => s.quality === 'bad').length;
      
      if (correctSelections >= stages[0].requiredCorrect && incorrectSelections === 0) {
        setScore(score + 100);
        setFeedback('Perfect! You selected only high-quality data! 🌟');
        setTimeout(() => nextStage(), 2000);
      } else {
        setFeedback(`Selected ${correctSelections} good and ${incorrectSelections} bad samples. Try again!`);
      }
    };

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          {stages[0].items.map(item => (
            <div
              key={item.id}
              onClick={() => handleSelect(item)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                selected.find(s => s.id === item.id)
                  ? 'border-blue-500 bg-blue-50 scale-105'
                  : 'border-gray-300 hover:border-blue-300'
              }`}
            >
              <div className="text-3xl mb-2">{item.emoji}</div>
              <div className="text-sm">{item.text}</div>
            </div>
          ))}
        </div>
        <button
          onClick={checkAnswers}
          disabled={selected.length === 0}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-300"
        >
          Check Selection ({selected.length} selected)
        </button>
      </div>
    );
  };

  // Stage 2: Sufficient Training Data
  const Stage2Component = () => {
    const [collected, setCollected] = useState({ Fruits: 0, Vehicles: 0, Animals: 0 });
    
    const collectData = (category) => {
      if (collected[category] < 15) {
        setCollected({ ...collected, [category]: collected[category] + 1 });
      }
    };

    const checkCompletion = () => {
      const allSufficient = Object.values(collected).every(count => count >= stages[1].minPerCategory);
      if (allSufficient) {
        setScore(score + 100);
        setFeedback('Excellent! You gathered enough diverse data! 📊');
        setTimeout(() => nextStage(), 2000);
      } else {
        setFeedback('Need at least 12 examples in each category!');
      }
    };

    return (
      <div className="space-y-4">
        {stages[1].categories.map(category => (
          <div key={category} className="bg-white p-4 rounded-lg border-2">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold">{category}</span>
              <span className="text-lg">{collected[category]} / 12</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4 mb-3">
              <div
                className={`h-4 rounded-full transition-all ${
                  collected[category] >= 12 ? 'bg-green-500' : 'bg-blue-500'
                }`}
                style={{ width: `${(collected[category] / 12) * 100}%` }}
              />
            </div>
            <button
              onClick={() => collectData(category)}
              className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700"
            >
              Collect {category} Data
            </button>
          </div>
        ))}
        <button
          onClick={checkCompletion}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700"
        >
          Complete Data Collection
        </button>
      </div>
    );
  };

  // Stage 3: Unseen Data Testing
  const Stage3Component = () => {
    const [evaluated, setEvaluated] = useState(false);
    
    const evaluateTests = () => {
      const correctCount = stages[2].testCases.filter(t => t.correct).length;
      const accuracy = (correctCount / stages[2].testCases.length) * 100;
      
      setEvaluated(true);
      setScore(score + Math.round(accuracy));
      setFeedback(`Buddy got ${correctCount}/${stages[2].testCases.length} correct! Accuracy: ${accuracy.toFixed(0)}%`);
      
      setTimeout(() => nextStage(), 3000);
    };

    return (
      <div className="space-y-4">
        <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-4 mb-4">
          <div className="font-bold mb-2">Testing on New Data</div>
          <div className="text-sm">These are examples Buddy has NEVER seen before!</div>
        </div>
        
        {stages[2].testCases.map((testCase, idx) => (
          <div key={idx} className={`p-4 rounded-lg border-2 ${
            evaluated
              ? testCase.correct
                ? 'border-green-500 bg-green-50'
                : 'border-red-500 bg-red-50'
              : 'border-gray-300'
          }`}>
            <div className="flex justify-between items-center">
              <div>
                <div className="font-bold">{testCase.input}</div>
                <div className="text-sm text-gray-600">Expected: {testCase.expected}</div>
                <div className="text-sm">Buddy predicted: {testCase.buddyGuess}</div>
              </div>
              {evaluated && (
                testCase.correct ? <CheckCircle className="text-green-600" /> : <XCircle className="text-red-600" />
              )}
            </div>
          </div>
        ))}
        
        {!evaluated && (
          <button
            onClick={evaluateTests}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700"
          >
            Evaluate Buddy's Performance
          </button>
        )}
      </div>
    );
  };

  // Stage 4: Accurate Predictions
  const Stage4Component = () => {
    const [currentPred, setCurrentPred] = useState(0);
    const [correct, setCorrect] = useState(0);
    
    const makePrediction = (option) => {
      const isCorrect = option === stages[3].predictions[currentPred].correct;
      
      if (isCorrect) {
        setCorrect(correct + 1);
        setFeedback('Correct! 🎯');
      } else {
        setFeedback('Not quite! Try to think about the patterns.');
      }
      
      setTimeout(() => {
        if (currentPred < stages[3].predictions.length - 1) {
          setCurrentPred(currentPred + 1);
          setFeedback('');
        } else {
          setScore(score + (correct + (isCorrect ? 1 : 0)) * 20);
          setFeedback(`Challenge complete! ${correct + (isCorrect ? 1 : 0)}/${stages[3].predictions.length} correct!`);
          setTimeout(() => nextStage(), 2000);
        }
      }, 1000);
    };

    return (
      <div className="space-y-4">
        <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
          <div className="text-lg font-bold mb-2">Prediction {currentPred + 1} of {stages[3].predictions.length}</div>
          <div className="text-sm">Correct so far: {correct}/{currentPred}</div>
        </div>
        
        <div className="bg-white p-6 rounded-lg border-2 border-gray-300 text-center">
          <div className="text-5xl mb-4">{stages[3].predictions[currentPred].item}</div>
          <div className="text-lg font-bold mb-4">What category is this?</div>
        </div>
        
        <div className="grid grid-cols-1 gap-3">
          {stages[3].predictions[currentPred].options.map(option => (
            <button
              key={option}
              onClick={() => makePrediction(option)}
              className="bg-purple-600 text-white py-4 rounded-lg font-bold hover:bg-purple-700 text-lg"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  };

  // Stage 5: Learning from Mistakes
  const Stage5Component = () => {
    const [corrections, setCorrections] = useState([]);
    
    const correctMistake = (mistake, correction) => {
      if (correction === mistake.correct) {
        setCorrections([...corrections, mistake.input]);
        setFeedback('Great correction! Buddy learned from this mistake! 📈');
        
        if (corrections.length + 1 === stages[4].mistakes.length) {
          setScore(score + 100);
          setTimeout(() => nextStage(), 2000);
        }
      } else {
        setFeedback('Not quite. Think about what category this really belongs to.');
      }
    };

    return (
      <div className="space-y-4">
        <div className="bg-orange-50 border-2 border-orange-300 rounded-lg p-4">
          <div className="font-bold mb-2">Learning from Errors</div>
          <div className="text-sm">Help Buddy understand his mistakes and learn the correct patterns!</div>
        </div>
        
        {stages[4].mistakes.map((mistake, idx) => (
          <div key={idx} className={`p-4 rounded-lg border-2 ${
            corrections.includes(mistake.input)
              ? 'border-green-500 bg-green-50'
              : 'border-red-300 bg-red-50'
          }`}>
            <div className="mb-3">
              <div className="text-2xl mb-2">{mistake.input}</div>
              <div className="text-sm text-red-600">❌ Buddy predicted: {mistake.predicted}</div>
              <div className="text-sm text-gray-600">Reason: {mistake.reason.replace('-', ' ')}</div>
            </div>
            
            {!corrections.includes(mistake.input) && (
              <div className="space-y-2">
                <div className="font-bold text-sm">What's the CORRECT category?</div>
                <div className="flex gap-2">
                  {['Fruit', 'Vehicle', 'Animal'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => correctMistake(mistake, cat)}
                      className="flex-1 bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}
            
            {corrections.includes(mistake.input) && (
              <div className="text-green-600 font-bold flex items-center gap-2">
                <CheckCircle size={20} /> Corrected! Buddy learned: {mistake.correct}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  // Stage 6: Speed Classification
  const Stage6Component = () => {
    const [currentItem, setCurrentItem] = useState(0);
    const [timeLeft, setTimeLeft] = useState(stages[5].timeLimit);
    const [classified, setClassified] = useState(0);
    const [started, setStarted] = useState(false);

    useEffect(() => {
      if (started && timeLeft > 0 && currentItem < stages[5].items.length) {
        const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
        return () => clearTimeout(timer);
      } else if (timeLeft === 0 || currentItem >= stages[5].items.length) {
        if (classified === stages[5].items.length) {
          setScore(score + 150);
          setFeedback('Perfect speed classification! ⚡');
          setTimeout(() => nextStage(), 2000);
        } else if (timeLeft === 0) {
          setFeedback('Time up! You classified ' + classified + '/' + stages[5].items.length);
          setTimeout(() => nextStage(), 2000);
        }
      }
    }, [timeLeft, started, currentItem]);

    const classify = (category) => {
      if (category === stages[5].items[currentItem].category) {
        setClassified(classified + 1);
        if (currentItem < stages[5].items.length - 1) {
          setCurrentItem(currentItem + 1);
        }
      }
    };

    const startChallenge = () => {
      setStarted(true);
    };

    if (!started) {
      return (
        <div className="text-center space-y-4">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-6 rounded-lg">
            <Zap size={48} className="mx-auto mb-4" />
            <div className="text-2xl font-bold mb-2">Speed Challenge!</div>
            <div className="text-lg">Classify {stages[5].items.length} items in {stages[5].timeLimit} seconds!</div>
          </div>
          <button
            onClick={startChallenge}
            className="w-full bg-green-600 text-white py-4 rounded-lg font-bold text-xl hover:bg-green-700"
          >
            START CHALLENGE
          </button>
        </div>
      );
    }

    if (currentItem >= stages[5].items.length) {
      return (
        <div className="text-center space-y-4">
          <div className="text-6xl mb-4">🎉</div>
          <div className="text-2xl font-bold">All items classified!</div>
          <div className="text-lg">Time remaining: {timeLeft}s</div>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center bg-gradient-to-r from-blue-500 to-purple-600 text-white p-4 rounded-lg">
          <div className="text-2xl font-bold">⏱️ {timeLeft}s</div>
          <div className="text-xl">{classified}/{stages[5].items.length}</div>
        </div>
        
        <div className="bg-white p-8 rounded-lg border-4 border-blue-500 text-center">
          <div className="text-6xl mb-4">{stages[5].items[currentItem].emoji}</div>
          <div className="text-2xl font-bold">{stages[5].items[currentItem].name}</div>
        </div>
        
        <div className="grid grid-cols-3 gap-3">
          <button
            onClick={() => classify('Fruit')}
            className="bg-red-500 text-white py-4 rounded-lg font-bold hover:bg-red-600 text-lg"
          >
            🍎 Fruit
          </button>
          <button
            onClick={() => classify('Vehicle')}
            className="bg-blue-500 text-white py-4 rounded-lg font-bold hover:bg-blue-600 text-lg"
          >
            🚗 Vehicle
          </button>
          <button
            onClick={() => classify('Animal')}
            className="bg-green-500 text-white py-4 rounded-lg font-bold hover:bg-green-600 text-lg"
          >
            🐾 Animal
          </button>
        </div>
      </div>
    );
  };

  // Stage 7: Real-World Challenge
  const Stage7Component = () => {
    const [phase, setPhase] = useState('intro');
    const [completed, setCompleted] = useState([]);
    
    const tasks = [
      { id: 1, task: "Collect diverse food examples", icon: Database },
      { id: 2, task: "Label healthy vs unhealthy", icon: Filter },
      { id: 3, task: "Train Buddy on the data", icon: Brain },
      { id: 4, task: "Test on new cafeteria items", icon: TestTube },
      { id: 5, task: "Improve from mistakes", icon: TrendingUp },
      { id: 6, task: "Deploy to help students", icon: Trophy }
    ];

    const completeTask = (taskId) => {
      if (!completed.includes(taskId)) {
        setCompleted([...completed, taskId]);
        
        if (completed.length + 1 === tasks.length) {
          setScore(score + 200);
          setPhase('complete');
          setShowCelebration(true);
        }
      }
    };

    if (phase === 'complete') {
      return (
        <div className="text-center space-y-4">
          <div className="text-6xl mb-4">🏆</div>
          <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-600">
            CHAMPIONSHIP COMPLETE!
          </div>
          <div className="text-xl">You're a Machine Learning Master!</div>
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-lg">
            <div className="text-2xl font-bold mb-2">Final Score: {score} points</div>
            <div className="text-lg">All 7 stages completed perfectly!</div>
          </div>
          <button
            onClick={() => setShowCelebration(true)}
            className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-4 rounded-lg font-bold text-xl hover:scale-105 transition-transform"
          >
            Claim Your Master Badge! 🏅
          </button>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-6 rounded-lg">
          <div className="text-2xl font-bold mb-2">{stages[6].scenario}</div>
          <div className="text-lg">{stages[6].task}</div>
        </div>
        
        <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4">
          <div className="font-bold mb-2">🎯 Your Mission:</div>
          <div className="text-sm">Complete all ML pipeline steps to build a real-world AI system!</div>
        </div>
        
        <div className="space-y-3">
          {tasks.map((task, idx) => {
            const isCompleted = completed.includes(task.id);
            const isNext = completed.length === idx;
            const Icon = task.icon;
            
            return (
              <div
                key={task.id}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isCompleted
                    ? 'border-green-500 bg-green-50'
                    : isNext
                    ? 'border-blue-500 bg-blue-50 scale-105'
                    : 'border-gray-300 bg-gray-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Icon className={isCompleted ? 'text-green-600' : 'text-gray-400'} />
                    <div>
                      <div className="font-bold">Step {task.id}</div>
                      <div className="text-sm">{task.task}</div>
                    </div>
                  </div>
                  
                  {isCompleted ? (
                    <CheckCircle className="text-green-600" size={32} />
                  ) : isNext ? (
                    <button
                      onClick={() => completeTask(task.id)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                      Complete
                    </button>
                  ) : (
                    <div className="text-gray-400">Locked</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const nextStage = () => {
    if (currentStage < stages.length - 1) {
      setCurrentStage(currentStage + 1);
      setFeedback('');
    }
  };

  const StageComponents = [
    Stage1Component,
    Stage2Component,
    Stage3Component,
    Stage4Component,
    Stage5Component,
    Stage6Component,
    Stage7Component
  ];

  const CurrentStageComponent = StageComponents[currentStage];

  if (showCelebration) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-yellow-400 via-orange-500 to-pink-600 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 text-center space-y-6">
            <div className="text-8xl mb-4 animate-bounce">🏆</div>
            
            <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-orange-600 mb-4">
              MACHINE LEARNING MASTER!
            </div>
            
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-8 rounded-xl">
              <Brain size={64} className="mx-auto mb-4" />
              <div className="text-3xl font-bold mb-2">Championship Champion Badge</div>
              <div className="text-xl">You conquered all 7 stages!</div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 my-6">
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-blue-600">{score}</div>
                <div className="text-sm text-gray-600">Total Points</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <div className="text-3xl font-bold text-green-600">7/7</div>
                <div className="text-sm text-gray-600">Stages Mastered</div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border-2 border-purple-300">
              <div className="text-xl font-bold mb-4">🎓 Skills Mastered:</div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-500" size={20} />
                  <span>Quality Data Selection</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-500" size={20} />
                  <span>Sufficient Training</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-500" size={20} />
                  <span>Testing & Evaluation</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-500" size={20} />
                  <span>Accurate Predictions</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-500" size={20} />
                  <span>Error Correction</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-500" size={20} />
                  <span>Classification</span>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white p-6 rounded-xl">
              <div className="text-2xl font-bold mb-3">🤖 What's Next?</div>
              <div className="text-lg mb-4">
                "I can see, speak, and learn! But what if I could MOVE and DO things in the real world?"
              </div>
              <div className="text-xl font-bold">Let's enter ROBOTICS! 🦾</div>
            </div>
            
            <div className="flex gap-4">
              <button
                onClick={() => window.location.reload()}
                className="flex-1 bg-gray-600 text-white py-4 rounded-xl font-bold hover:bg-gray-700"
              >
                Play Again
              </button>
              <button
                className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 text-white py-4 rounded-xl font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2"
              >
                Next: Robotics <ArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <div className="text-7xl mb-4">🏟️</div>
              <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-4">
                Machine Learning Championship
              </h1>
              <p className="text-xl text-gray-600 mb-6">
                The Ultimate ML Challenge Awaits!
              </p>
            </div>

            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white p-6 rounded-xl mb-6">
              <div className="text-2xl font-bold mb-3">🎯 Championship Overview</div>
              <p className="text-lg">
                Compete in 7 challenging stages to prove you're a true Machine Learning Master! 
                Each stage tests a different crucial ML skill you've learned.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {stages.map((stage, idx) => {
                const Icon = stage.icon;
                return (
                  <div key={stage.id} className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-lg border-2 border-purple-200">
                    <div className="flex items-start gap-3">
                      <div className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center font-bold">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Icon size={20} className="text-purple-600" />
                          <div className="font-bold text-purple-900">{stage.title}</div>
                        </div>
                        <div className="text-sm text-gray-600">{stage.description}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6 mb-6">
              <div className="text-xl font-bold mb-3 text-blue-900">💡 What You'll Learn:</div>
              <p className="text-gray-700 text-lg leading-relaxed">
                "Machine learning masters can train with data, ensure quality, test accuracy, 
                make predictions, learn from errors, and classify perfectly!"
              </p>
            </div>

            <button
              onClick={() => setGameStarted(true)}
              className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white py-6 rounded-xl font-bold text-2xl hover:scale-105 transition-transform shadow-lg"
            >
              🏆 START CHAMPIONSHIP
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Trophy className="text-yellow-500" size={40} />
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">ML Championship</h1>
                  <p className="text-gray-600">Stage {currentStage + 1} of 7</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold text-purple-600">{score}</div>
                <div className="text-sm text-gray-600">Points</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
              <div
                className="bg-gradient-to-r from-green-500 to-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${((currentStage + 1) / stages.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Stage Header */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-6 rounded-xl mb-6">
            <div className="flex items-center gap-3 mb-2">
              {React.createElement(stages[currentStage].icon, { size: 32 })}
              <h2 className="text-2xl font-bold">{stages[currentStage].title}</h2>
            </div>
            <p className="text-lg mb-2">{stages[currentStage].description}</p>
            <p className="text-sm bg-white/20 rounded-lg p-3 mt-3">
              🎯 {stages[currentStage].challenge}
            </p>
          </div>

          {/* Stage Content */}
          <CurrentStageComponent />

          {/* Feedback */}
          {feedback && (
            <div className={`mt-4 p-4 rounded-lg font-bold text-center ${
              feedback.includes('Perfect') || feedback.includes('Excellent') || feedback.includes('Great')
                ? 'bg-green-100 text-green-800'
                : feedback.includes('Not quite') || feedback.includes('Try again')
                ? 'bg-red-100 text-red-800'
                : 'bg-blue-100 text-blue-800'
            }`}>
              {feedback}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MLChampionshipGame;