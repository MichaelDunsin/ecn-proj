import React, { useState, useEffect, useRef } from 'react';
import { 
  Users, 
  Play, 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  BarChart3, 
  User, 
  Gamepad2,
  Music,
  Volume2,
  VolumeX
} from 'lucide-react';

// --- Mock Data ---
const QUIZ_DATA = [
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correct: 2,
    time: 10
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correct: 1,
    time: 10
  },
  {
    question: "What is 5 + 7?",
    options: ["10", "11", "12", "13"],
    correct: 2,
    time: 5
  },
  {
    question: "Who painted the Mona Lisa?",
    options: ["Van Gogh", "Picasso", "Da Vinci", "Dalí"],
    correct: 2,
    time: 15
  }
];

const SHAPES = [
  { color: 'bg-red-500', icon: '▲', hover: 'hover:bg-red-600' },
  { color: 'bg-blue-500', icon: '◆', hover: 'hover:bg-blue-600' },
  { color: 'bg-yellow-500', icon: '●', hover: 'hover:bg-yellow-600' },
  { color: 'bg-green-500', icon: '■', hover: 'hover:bg-green-600' },
];

const App = () => {
  const [gameState, setGameState] = useState('LANDING'); // LANDING, LOBBY, QUESTION, REVEAL, SCOREBOARD, PODIUM
  const [pin, setPin] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [timer, setTimer] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [players, setPlayers] = useState([
    { name: 'QuizMaster', score: 0 },
    { name: 'LearningLlama', score: 0 },
    { name: 'BrainyBee', score: 0 }
  ]);
  const [mute, setMute] = useState(false);

  // Sound placeholders (Visual only for this environment)
  const timerInterval = useRef(null);

  const generatePin = () => Math.floor(100000 + Math.random() * 900000).toString();

  const handleStartGame = () => {
    if (!pin) setPin(generatePin());
    setGameState('LOBBY');
  };

  const handleJoinGame = () => {
    if (playerName.trim()) {
      setPlayers([...players, { name: playerName, score: 0 }]);
      setGameState('LOBBY');
    }
  };

  const startQuestion = () => {
    const q = QUIZ_DATA[currentQuestionIdx];
    setSelectedAnswer(null);
    setIsCorrect(false);
    setTimer(q.time);
    setGameState('QUESTION');

    timerInterval.current = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(timerInterval.current);
          revealAnswer(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const revealAnswer = (index) => {
    clearInterval(timerInterval.current);
    const correctIdx = QUIZ_DATA[currentQuestionIdx].correct;
    const wasCorrect = index === correctIdx;
    
    if (wasCorrect) {
      // Calculate speed bonus
      const bonus = Math.floor((timer / QUIZ_DATA[currentQuestionIdx].time) * 500);
      const points = 500 + bonus;
      setScore(s => s + points);
      setIsCorrect(true);
      
      // Update our player in the list
      setPlayers(prev => prev.map(p => 
        p.name === (playerName || 'You') ? { ...p, score: p.score + points } : p
      ));
    } else {
      setIsCorrect(false);
    }

    setSelectedAnswer(index);
    setGameState('REVEAL');
  };

  const nextStep = () => {
    if (gameState === 'REVEAL') {
      setGameState('SCOREBOARD');
    } else if (gameState === 'SCOREBOARD') {
      if (currentQuestionIdx < QUIZ_DATA.length - 1) {
        setCurrentQuestionIdx(prev => prev + 1);
        startQuestion();
      } else {
        setGameState('PODIUM');
      }
    }
  };

  // --- Screens ---

  const LandingScreen = () => (
    <div className="flex flex-col items-center justify-center min-h-screen bg-purple-700 text-white p-4">
      <h1 className="text-6xl font-black mb-12 tracking-tighter italic">Kahoot!</h1>
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md flex flex-col gap-4">
        <input 
          type="text" 
          placeholder="Nickname" 
          className="p-4 border-2 border-gray-200 rounded text-black text-center font-bold text-xl focus:outline-none focus:border-purple-500"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
        />
        <button 
          onClick={handleJoinGame}
          className="bg-gray-800 hover:bg-black text-white p-4 rounded font-bold text-xl transition-all"
        >
          Enter
        </button>
        <div className="relative flex py-5 items-center">
          <div className="flex-grow border-t border-gray-300"></div>
          <span className="flex-shrink mx-4 text-gray-400 font-bold uppercase text-xs">or host a game</span>
          <div className="flex-grow border-t border-gray-300"></div>
        </div>
        <button 
          onClick={handleStartGame}
          className="bg-purple-600 hover:bg-purple-700 text-white p-4 rounded font-bold text-xl transition-all flex items-center justify-center gap-2"
        >
          <Play size={20} /> Create Game
        </button>
      </div>
    </div>
  );

  const LobbyScreen = () => (
    <div className="flex flex-col min-h-screen bg-purple-600 text-white">
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="bg-white text-black p-6 rounded-xl shadow-lg text-center mb-12">
          <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Join at www.kahoot.it</p>
          <h2 className="text-7xl font-black tracking-tight">{pin || '123456'}</h2>
        </div>
        
        <div className="w-full max-w-4xl">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-2 bg-black/20 px-4 py-2 rounded-full">
              <Users size={20} />
              <span className="font-bold text-xl">{players.length}</span>
            </div>
            <h1 className="text-3xl font-bold">Lobby</h1>
            <button 
              onClick={() => setMute(!mute)}
              className="p-2 hover:bg-white/10 rounded-full transition-colors"
            >
              {mute ? <VolumeX /> : <Volume2 />}
            </button>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {players.map((p, i) => (
              <div key={i} className="bg-white/10 p-3 rounded text-center font-bold animate-bounce" style={{animationDelay: `${i * 0.1}s`}}>
                {p.name}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="p-8 bg-black/10 flex justify-center">
        <button 
          onClick={startQuestion}
          className="bg-white text-purple-700 px-12 py-4 rounded-lg font-black text-2xl shadow-xl hover:scale-105 transition-transform"
        >
          Start
        </button>
      </div>
    </div>
  );

  const QuestionScreen = () => {
    const q = QUIZ_DATA[currentQuestionIdx];
    return (
      <div className="flex flex-col min-h-screen bg-gray-100 font-sans">
        <div className="bg-white p-8 text-center shadow-md">
          <h2 className="text-3xl font-bold text-gray-800">{q.question}</h2>
        </div>
        
        <div className="flex-1 flex flex-col items-center justify-center p-4 relative">
          <div className="absolute left-10 top-1/2 -translate-y-1/2 w-24 h-24 rounded-full border-8 border-purple-500 flex items-center justify-center bg-white shadow-xl">
            <span className="text-4xl font-black text-purple-600">{timer}</span>
          </div>
          
          <div className="w-48 h-48 bg-gray-300 rounded flex items-center justify-center text-gray-400 mb-8 border-4 border-dashed border-gray-400">
             <Gamepad2 size={64} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-6xl">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => revealAnswer(i)}
                className={`${SHAPES[i].color} ${SHAPES[i].hover} text-white p-8 rounded-lg flex items-center gap-6 shadow-lg transition-all active:scale-95 group`}
              >
                <span className="text-4xl opacity-80 group-hover:scale-125 transition-transform">{SHAPES[i].icon}</span>
                <span className="text-2xl font-bold text-left">{opt}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const RevealScreen = () => {
    const q = QUIZ_DATA[currentQuestionIdx];
    const isWin = selectedAnswer === q.correct;
    
    return (
      <div className={`flex flex-col min-h-screen ${isWin ? 'bg-green-500' : 'bg-red-500'} text-white items-center justify-center p-6`}>
        <div className="text-center animate-pulse">
          {isWin ? (
            <>
              <CheckCircle2 size={120} className="mx-auto mb-6" />
              <h1 className="text-6xl font-black mb-2 uppercase">Correct!</h1>
              <p className="text-2xl font-bold">Answer streak: 🔥 1</p>
              <div className="mt-8 bg-black/20 px-8 py-4 rounded-full text-3xl font-black">
                +{score}
              </div>
            </>
          ) : (
            <>
              <XCircle size={120} className="mx-auto mb-6" />
              <h1 className="text-6xl font-black mb-2 uppercase">Incorrect</h1>
              <p className="text-2xl font-bold">Don't give up!</p>
            </>
          )}
        </div>
        <button 
          onClick={nextStep}
          className="absolute bottom-10 right-10 bg-white text-gray-800 px-8 py-3 rounded font-bold shadow-xl hover:bg-gray-100"
        >
          Next
        </button>
      </div>
    );
  };

  const ScoreboardScreen = () => {
    const sortedPlayers = [...players].sort((a, b) => b.score - a.score);
    return (
      <div className="flex flex-col min-h-screen bg-purple-700 text-white items-center p-8">
        <h1 className="text-4xl font-black mb-12 uppercase tracking-widest">Scoreboard</h1>
        <div className="w-full max-w-2xl bg-white/10 rounded-xl overflow-hidden shadow-2xl">
          {sortedPlayers.map((p, i) => (
            <div 
              key={i} 
              className={`flex justify-between items-center p-5 border-b border-white/10 ${p.name === (playerName || 'You') ? 'bg-white/20' : ''}`}
            >
              <div className="flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold">{i + 1}</span>
                <span className="text-xl font-bold">{p.name}</span>
              </div>
              <span className="text-xl font-black">{p.score}</span>
            </div>
          ))}
        </div>
        <button 
          onClick={nextStep}
          className="mt-12 bg-white text-purple-700 px-12 py-4 rounded-lg font-black text-2xl shadow-xl hover:scale-105 transition-transform"
        >
          Next Question
        </button>
      </div>
    );
  };

  const PodiumScreen = () => {
    const sorted = [...players].sort((a, b) => b.score - a.score);
    return (
      <div className="flex flex-col min-h-screen bg-purple-900 text-white items-center justify-center p-4">
        <h1 className="text-5xl font-black mb-16 tracking-tighter">Podium</h1>
        
        <div className="flex items-end justify-center gap-2 md:gap-4 w-full max-w-4xl h-80">
          {/* 2nd Place */}
          <div className="flex flex-col items-center w-32 md:w-48">
            <div className="text-lg font-bold mb-2 truncate w-full text-center">{sorted[1]?.name || 'N/A'}</div>
            <div className="bg-purple-500 w-full h-40 rounded-t-lg flex flex-col items-center justify-start pt-4 shadow-lg border-x-2 border-t-2 border-white/10">
              <span className="text-6xl font-black opacity-30">2</span>
              <span className="font-bold mt-2">{sorted[1]?.score || 0}</span>
            </div>
          </div>
          
          {/* 1st Place */}
          <div className="flex flex-col items-center w-40 md:w-64">
            <Trophy className="text-yellow-400 mb-4 animate-bounce" size={48} />
            <div className="text-2xl font-black mb-2 truncate w-full text-center">{sorted[0]?.name || 'Champion'}</div>
            <div className="bg-purple-400 w-full h-64 rounded-t-lg flex flex-col items-center justify-start pt-4 shadow-2xl border-x-2 border-t-2 border-white/20 relative">
               <span className="text-8xl font-black opacity-40">1</span>
               <span className="text-xl font-black mt-2">{sorted[0]?.score || 0}</span>
            </div>
          </div>
          
          {/* 3rd Place */}
          <div className="flex flex-col items-center w-32 md:w-48">
             <div className="text-lg font-bold mb-2 truncate w-full text-center">{sorted[2]?.name || 'N/A'}</div>
            <div className="bg-purple-600 w-full h-24 rounded-t-lg flex flex-col items-center justify-start pt-4 shadow-lg border-x-2 border-t-2 border-white/5">
              <span className="text-5xl font-black opacity-20">3</span>
              <span className="font-bold mt-2">{sorted[2]?.score || 0}</span>
            </div>
          </div>
        </div>

        <button 
          onClick={() => window.location.reload()}
          className="mt-20 bg-green-500 text-white px-10 py-4 rounded-full font-black text-xl shadow-xl hover:bg-green-600 transition-colors"
        >
          Play Again
        </button>
      </div>
    );
  };

  return (
    <div className="w-full h-full select-none">
      {gameState === 'LANDING' && <LandingScreen />}
      {gameState === 'LOBBY' && <LobbyScreen />}
      {gameState === 'QUESTION' && <QuestionScreen />}
      {gameState === 'REVEAL' && <RevealScreen />}
      {gameState === 'SCOREBOARD' && <ScoreboardScreen />}
      {gameState === 'PODIUM' && <PodiumScreen />}
    </div>
  );
};

export default App;