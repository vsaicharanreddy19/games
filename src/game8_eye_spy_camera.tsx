// Game 5 - Eye Spy Camera
import React, { useState, useRef, useEffect } from 'react';
import { Camera, Eye, Award, ArrowRight, CheckCircle, XCircle, Star, Sparkles, Target, Zap } from 'lucide-react';

const EyeSpyCameraQuest = () => {
  const [gamePhase, setGamePhase] = useState('intro'); // intro, training, testing, complete
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [labeledObjects, setLabeledObjects] = useState([]);
  const [selectedLabel, setSelectedLabel] = useState('');
  const [testResults, setTestResults] = useState([]);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [buddyMessage, setBuddyMessage] = useState('');
  const canvasRef = useRef(null);
  const imageRef = useRef(null);

  // Training images with multiple objects
  const trainingImages = [
    {
      id: 1,
      src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2UwZjJmZSIvPjxjaXJjbGUgY3g9IjEwMCIgY3k9IjEwMCIgcj0iNDAiIGZpbGw9IiNmZmQ3MDAiLz48cmVjdCB4PSIyMDAiIHk9IjYwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjgwIiBmaWxsPSIjZmY2YjZiIiByeD0iMTAiLz48cG9seWdvbiBwb2ludHM9IjEwMCwyMDAgMTUwLDI1MCA1MCwyNTAiIGZpbGw9IiM0ZGE5ZmYiLz48dGV4dCB4PSIyMDAiIHk9IjI1MCIgZm9udC1mYW1pbHk9IkFyaWFsIiBmb250LXNpemU9IjE0IiBmaWxsPSIjNjY2Ij5JbWFnZSAxOiBCYXNpYyBTaGFwZXM8L3RleHQ+PC9zdmc+',
      name: 'Basic Shapes',
      correctLabels: ['circle', 'rectangle', 'triangle']
    },
    {
      id: 2,
      src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2ZmZjhlNyIvPjxyZWN0IHg9IjUwIiB5PSI1MCIgd2lkdGg9IjgwIiBoZWlnaHQ9IjEyMCIgZmlsbD0iIzhhNTczOCIvPjxjaXJjbGUgY3g9IjkwIiBjeT0iNDAiIHI9IjUwIiBmaWxsPSIjMmVjYzcxIi8+PHJlY3QgeD0iMjAwIiB5PSIxMDAiIHdpZHRoPSIxNTAiIGhlaWdodD0iODAiIGZpbGw9IiNmZjZiNmIiIHJ4PSIxNSIvPjxyZWN0IHg9IjIyMCIgeT0iMTIwIiB3aWR0aD0iMzAiIGhlaWdodD0iNDAiIGZpbGw9IiM2NmQ5ZWYiLz48cmVjdCB4PSIyOTAiIHk9IjEyMCIgd2lkdGg9IjMwIiBoZWlnaHQ9IjQwIiBmaWxsPSIjNjZkOWVmIi8+PHRleHQgeD0iMTUwIiB5PSIyNzAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzY2NiI+SW1hZ2UgMjogVHJlZSAmIEhvdXNlPC90ZXh0Pjwvc3ZnPg==',
      name: 'Tree and House',
      correctLabels: ['tree', 'house', 'window']
    },
    {
      id: 3,
      src: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgZmlsbD0iI2UwZjdmYSIvPjxjaXJjbGUgY3g9IjIwMCIgY3k9IjgwIiByPSI0MCIgZmlsbD0iI2ZmZDcwMCIvPjxlbGxpcHNlIGN4PSIxMDAiIGN5PSIxNTAiIHJ4PSI2MCIgcnk9IjMwIiBmaWxsPSIjZmY5ZjQzIi8+PGNpcmNsZSBjeD0iMTAwIiBjeT0iMTMwIiByPSIyNSIgZmlsbD0iI2ZmOWY0MyIvPjxyZWN0IHg9Ijk1IiB5PSIxNjAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIzMCIgZmlsbD0iI2ZmOWY0MyIvPjxjaXJjbGUgY3g9IjMwMCIgY3k9IjE1MCIgcj0iNDAiIGZpbGw9IiNlYzRkYWIiLz48ZWxsaXBzZSBjeD0iMjcwIiBjeT0iMTcwIiByeD0iMTUiIHJ5PSIyNSIgZmlsbD0iI2VjNGRhYiIvPjxlbGxpcHNlIGN4PSIzMzAiIGN5PSIxNzAiIHJ4PSIxNSIgcnk9IjI1IiBmaWxsPSIjZWM0ZGFiIi8+PHRleHQgeD0iMTIwIiB5PSIyNzAiIGZvbnQtZmFtaWx5PSJBcmlhbCIgZm9udC1zaXplPSIxNCIgZmlsbD0iIzY2NiI+SW1hZ2UgMzogU3VuLCBDYXQgJiBCaXJkPC90ZXh0Pjwvc3ZnPg==',
      name: 'Animals and Sun',
      correctLabels: ['sun', 'cat', 'bird']
    }
  ];

  // Available labels for students to choose from
  const availableLabels = [
    'circle', 'rectangle', 'triangle', 'square',
    'tree', 'house', 'window', 'door',
    'sun', 'cat', 'bird', 'dog',
    'car', 'flower', 'star', 'cloud'
  ];

  useEffect(() => {
    if (gamePhase === 'training' && canvasRef.current && imageRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const img = imageRef.current;
      
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      
      // Draw existing labels
      labeledObjects.forEach(obj => {
        ctx.strokeStyle = '#4dff88';
        ctx.lineWidth = 3;
        ctx.strokeRect(obj.x - 30, obj.y - 30, 60, 60);
        ctx.fillStyle = '#4dff88';
        ctx.font = 'bold 14px Arial';
        ctx.fillText(obj.label, obj.x - 25, obj.y - 35);
      });
    }
  }, [labeledObjects, gamePhase]);

  const handleCanvasClick = (e) => {
    if (!selectedLabel) {
      setBuddyMessage("Please select a label first!");
      setShowFeedback(true);
      setTimeout(() => setShowFeedback(false), 2000);
      return;
    }

    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const newLabel = {
      x,
      y,
      label: selectedLabel,
      imageId: trainingImages[currentImageIndex].id
    };

    setLabeledObjects([...labeledObjects, newLabel]);
    setBuddyMessage(`Great! I learned that this is a ${selectedLabel}!`);
    setShowFeedback(true);
    setTimeout(() => setShowFeedback(false), 2000);
    setSelectedLabel('');
  };

  const handleNextImage = () => {
    if (currentImageIndex < trainingImages.length - 1) {
      setCurrentImageIndex(currentImageIndex + 1);
      setBuddyMessage("Show me more objects to learn!");
    } else {
      startTesting();
    }
  };

  const startTesting = () => {
    setGamePhase('testing');
    setCurrentImageIndex(0);
    setBuddyMessage("Now let's see if I can identify objects on my own!");
  };

  const handleTestAnswer = (userAnswer) => {
    const currentImage = trainingImages[currentImageIndex];
    const isCorrect = currentImage.correctLabels.includes(userAnswer.toLowerCase());
    
    const result = {
      imageId: currentImage.id,
      userAnswer,
      correct: isCorrect
    };

    setTestResults([...testResults, result]);
    
    if (isCorrect) {
      setScore(score + 10);
      setBuddyMessage(`Yes! I see a ${userAnswer}! 🎉`);
    } else {
      setBuddyMessage(`Hmm, I'm not sure about that one. Let me learn more!`);
    }
    
    setShowFeedback(true);
    setTimeout(() => {
      setShowFeedback(false);
      if (currentImageIndex < trainingImages.length - 1) {
        setCurrentImageIndex(currentImageIndex + 1);
      } else {
        completeGame();
      }
    }, 2000);
  };

  const completeGame = () => {
    setGamePhase('complete');
    const totalTests = testResults.length;
    const correctTests = testResults.filter(r => r.correct).length;
    const finalScore = Math.round((correctTests / totalTests) * 100);
    setScore(finalScore);
  };

  const IntroScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-2xl">
                <Camera className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">Eye Spy Camera Quest</h1>
                <p className="text-gray-600">Game 8: Computer Vision</p>
              </div>
            </div>
            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-2 rounded-full">
              <span className="text-white font-bold">Level 8</span>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="bg-white p-3 rounded-xl">
                <Eye className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800 mb-2">Welcome to the Photography Studio! 📸</h2>
                <p className="text-gray-700 leading-relaxed">
                  Hi! I'm Buddy, and I need your help learning to see! Just like you can look at a picture and recognize a cat, a car, or a tree, AI can learn to do the same thing. This is called <span className="font-bold text-purple-600">Computer Vision</span>!
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border-2 border-green-200">
              <div className="flex items-center gap-3 mb-3">
                <Target className="w-6 h-6 text-green-600" />
                <h3 className="font-bold text-gray-800">Your Mission</h3>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">1.</span>
                  <span>Show me pictures with different objects</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">2.</span>
                  <span>Click on objects and label them</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">3.</span>
                  <span>Help me learn to identify 10 objects</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 font-bold">4.</span>
                  <span>Test if I can recognize them in new pictures</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-yellow-50 to-amber-100 p-6 rounded-2xl border-2 border-yellow-200">
              <div className="flex items-center gap-3 mb-3">
                <Sparkles className="w-6 h-6 text-yellow-600" />
                <h3 className="font-bold text-gray-800">What You'll Learn</h3>
              </div>
              <div className="space-y-3 text-gray-700">
                <p className="flex items-start gap-2">
                  <span className="text-yellow-600">•</span>
                  <span>How AI "sees" and processes images</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-yellow-600">•</span>
                  <span>How to train AI to recognize objects</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-yellow-600">•</span>
                  <span>Why labeling training data is important</span>
                </p>
                <p className="flex items-start gap-2">
                  <span className="text-yellow-600">•</span>
                  <span>How computer vision works in the real world</span>
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-2xl p-6 mb-6">
            <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
              <Zap className="w-5 h-5 text-purple-600" />
              How Computer Vision Works
            </h3>
            <p className="text-gray-700 mb-4">
              When you show me a picture, I break it down into tiny pieces called <span className="font-bold">pixels</span>. Then I look for patterns like colors, shapes, and edges. After you label objects for me, I learn to recognize those patterns again in new pictures!
            </p>
            <div className="bg-white rounded-xl p-4">
              <p className="text-sm text-gray-600 italic">
                💡 Fun Fact: This is how self-driving cars recognize stop signs, how your phone unlocks with your face, and how apps can identify plants and animals!
              </p>
            </div>
          </div>

          <button
            onClick={() => setGamePhase('training')}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 transform transition hover:scale-105"
          >
            Start Teaching Buddy to See!
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );

  const TrainingPhase = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Training Phase</h2>
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 px-4 py-2 rounded-full">
                <span className="text-blue-800 font-bold">Image {currentImageIndex + 1} of {trainingImages.length}</span>
              </div>
              <div className="bg-green-100 px-4 py-2 rounded-full">
                <span className="text-green-800 font-bold">{labeledObjects.length} Objects Labeled</span>
              </div>
            </div>
          </div>

          {showFeedback && (
            <div className="bg-green-100 border-2 border-green-300 rounded-xl p-4 mb-4 animate-pulse">
              <p className="text-green-800 font-bold text-center">{buddyMessage}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-2">
              <div className="bg-gray-100 rounded-2xl p-4">
                <h3 className="font-bold text-gray-800 mb-3">Click on objects to label them:</h3>
                <div className="relative border-4 border-gray-300 rounded-xl overflow-hidden">
                  <img
                    ref={imageRef}
                    src={trainingImages[currentImageIndex].src}
                    alt={trainingImages[currentImageIndex].name}
                    className="w-full"
                    style={{ display: 'none' }}
                    onLoad={() => {
                      const canvas = canvasRef.current;
                      const ctx = canvas.getContext('2d');
                      const img = imageRef.current;
                      canvas.width = img.width;
                      canvas.height = img.height;
                      ctx.drawImage(img, 0, 0);
                    }}
                  />
                  <canvas
                    ref={canvasRef}
                    onClick={handleCanvasClick}
                    className="w-full cursor-crosshair"
                  />
                </div>
                <p className="text-sm text-gray-600 mt-2 text-center">
                  {selectedLabel ? `Click on a ${selectedLabel} in the image` : 'Select a label first, then click on the object'}
                </p>
              </div>
            </div>

            <div>
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-4">
                <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                  <Eye className="w-5 h-5 text-purple-600" />
                  Select a Label
                </h3>
                <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto">
                  {availableLabels.map(label => (
                    <button
                      key={label}
                      onClick={() => setSelectedLabel(label)}
                      className={`py-2 px-3 rounded-lg font-semibold text-sm transition ${
                        selectedLabel === label
                          ? 'bg-purple-600 text-white'
                          : 'bg-white text-gray-700 hover:bg-purple-100'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 rounded-2xl p-4 mt-4">
                <h3 className="font-bold text-gray-800 mb-2">Labeled Objects:</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {labeledObjects.filter(obj => obj.imageId === trainingImages[currentImageIndex].id).map((obj, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-2 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span className="text-sm font-semibold">{obj.label}</span>
                    </div>
                  ))}
                  {labeledObjects.filter(obj => obj.imageId === trainingImages[currentImageIndex].id).length === 0 && (
                    <p className="text-gray-500 text-sm italic">No objects labeled yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleNextImage}
            disabled={labeledObjects.filter(obj => obj.imageId === trainingImages[currentImageIndex].id).length === 0}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-400 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 transform transition hover:scale-105 disabled:hover:scale-100"
          >
            {currentImageIndex < trainingImages.length - 1 ? 'Next Image' : 'Start Testing!'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );

  const TestingPhase = () => (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Testing Phase</h2>
            <div className="flex items-center gap-4">
              <div className="bg-purple-100 px-4 py-2 rounded-full">
                <span className="text-purple-800 font-bold">Test {currentImageIndex + 1} of {trainingImages.length}</span>
              </div>
              <div className="bg-yellow-100 px-4 py-2 rounded-full">
                <span className="text-yellow-800 font-bold">Score: {score}</span>
              </div>
            </div>
          </div>

          {showFeedback && (
            <div className={`${testResults[testResults.length - 1]?.correct ? 'bg-green-100 border-green-300' : 'bg-orange-100 border-orange-300'} border-2 rounded-xl p-4 mb-4 animate-pulse`}>
              <p className={`${testResults[testResults.length - 1]?.correct ? 'text-green-800' : 'text-orange-800'} font-bold text-center`}>{buddyMessage}</p>
            </div>
          )}

          <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-6 mb-6">
            <p className="text-gray-700 text-center mb-4">
              Now I'll try to identify objects! What do I see in this image?
            </p>
            <div className="bg-white rounded-xl p-4">
              <img
                src={trainingImages[currentImageIndex].src}
                alt={trainingImages[currentImageIndex].name}
                className="w-full rounded-lg"
              />
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-6">
            <h3 className="font-bold text-gray-800 mb-4 text-center">What objects do you see? (Pick one)</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {availableLabels.slice(0, 8).map(label => (
                <button
                  key={label}
                  onClick={() => handleTestAnswer(label)}
                  className="bg-white hover:bg-purple-100 text-gray-800 font-semibold py-3 px-4 rounded-xl border-2 border-gray-200 hover:border-purple-400 transition transform hover:scale-105"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const CompleteScreen = () => {
    const totalTests = testResults.length;
    const correctTests = testResults.filter(r => r.correct).length;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
            <div className="mb-6">
              <div className="inline-block bg-gradient-to-br from-yellow-400 to-orange-500 p-6 rounded-full mb-4 animate-bounce">
                <Award className="w-16 h-16 text-white" />
              </div>
              <h1 className="text-4xl font-bold text-gray-800 mb-2">Vision Starter Badge Earned! 🎉</h1>
              <p className="text-xl text-gray-600">You taught me to see!</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-2xl p-6">
                <div className="text-4xl font-bold text-green-600 mb-2">{labeledObjects.length}</div>
                <div className="text-sm text-gray-700 font-semibold">Objects Labeled</div>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl p-6">
                <div className="text-4xl font-bold text-blue-600 mb-2">{correctTests}/{totalTests}</div>
                <div className="text-sm text-gray-700 font-semibold">Tests Passed</div>
              </div>
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-6">
                <div className="text-4xl font-bold text-purple-600 mb-2">{score}%</div>
                <div className="text-sm text-gray-700 font-semibold">Final Score</div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-3 flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                What You Accomplished
              </h3>
              <div className="space-y-2 text-left max-w-2xl mx-auto">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Learned how AI processes and analyzes images</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Trained an AI model by labeling objects in images</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Tested how well the AI learned to recognize objects</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">Discovered the importance of training data in computer vision</span>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-2">Buddy's Message:</h3>
              <p className="text-gray-700 italic">
                "Thanks to you, I can now recognize objects in pictures! But there's so much more to learn. Sometimes objects look similar—like a circle and a ball, or a square and a box. Let's learn how to tell them apart!"
              </p>
            </div>

            <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-2xl p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-2">🚀 Next Adventure</h3>
              <p className="text-gray-700">
                I can recognize objects now! But how do I tell the difference between similar things? Let's go to the <span className="font-bold text-orange-600">Shape Sorter Station</span>!
              </p>
            </div>

            <button
              onClick={() => alert('Proceeding to Game 9: Shape Sorter Station')}
              className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-3 mx-auto transform transition hover:scale-105"
            >
              Continue to Shape Sorter Station
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="mt-6 flex justify-center gap-4">
              <button
                onClick={() => window.location.reload()}
                className="text-gray-600 hover:text-gray-800 font-semibold flex items-center gap-2"
              >
                <Star className="w-4 h-4" />
                Play Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div>
      {gamePhase === 'intro' && <IntroScreen />}
      {gamePhase === 'training' && <TrainingPhase />}
      {gamePhase === 'testing' && <TestingPhase />}
      {gamePhase === 'complete' && <CompleteScreen />}
    </div>
  );
};

export default EyeSpyCameraQuest;