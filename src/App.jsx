import { useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import 'bootstrap/dist/css/bootstrap.css'
import './App.css'

let isRestoredLogged = false;

function getInitialStopwatchState() {
  const savedData = localStorage.getItem('stopwatch');
  if (savedData) {
    try {
      const parsedData = JSON.parse(savedData);
      const initialSeconds = typeof parsedData.seconds === 'number' ? parsedData.seconds : 0;
      const initialLaps = Array.isArray(parsedData.laps) ? parsedData.laps : [];

      if (!isRestoredLogged) {
        console.log(`Przywrócono: ${initialSeconds} s, okrążeń: ${initialLaps.length}`);
        isRestoredLogged = true;
      }

      return { seconds: initialSeconds, laps: initialLaps };
    } catch {
      return { seconds: 0, laps: [] };
    }
  }
  return { seconds: 0, laps: [] };
}

function App() {
  const [initialState] = useState(getInitialStopwatchState);
  const [seconds, setSeconds] = useState(initialState.seconds);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState(initialState.laps);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = setInterval(() => {
      setSeconds((prevSeconds) => prevSeconds + 1);
    }, 1000);

    return () => clearInterval(intervalId);
  }, [isRunning]);

  const saveStopwatchState = (currentSeconds, currentLaps) => {
    const stateToSave = {
      seconds: currentSeconds,
      laps: currentLaps,
    };
    localStorage.setItem('stopwatch', JSON.stringify(stateToSave));
  };

  const handleStart = () => {
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
    saveStopwatchState(seconds, laps);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log([]);
    saveStopwatchState(0, []);
  };

  const handleLap = () => {
    const updatedLaps = [...laps, seconds];
    setLaps(updatedLaps);
    console.log(updatedLaps);
    saveStopwatchState(seconds, updatedLaps);
  };

  const handleClearStorage = () => {
    localStorage.removeItem('stopwatch');
    setIsRunning(false);
    setSeconds(0);
    setLaps([]);
    console.log('Pamięć wyczyszczona');
  };

  return (
    <>
    <div className="container mt-3">
      <h2>Stoper</h2>
      <h1> {seconds}s</h1>
      <div className="mb-2">
        <div className="btn-group" role="group">
          <div class="btn-group" role="group">
            <button type="button" class="btn btn-success" onClick={handleStart} disabled={isRunning}>Start</button>
            <button type="button" class="btn btn-danger" onClick={handleStop} disabled={!isRunning}>Stop</button>
            <button type="button" class="btn btn-secondary" onClick={handleReset}>Reset</button>
            <button type="button" class="btn btn-info" onClick={handleLap} disabled={!isRunning}>Okrążenie</button>
          </div>
        </div>
      <div>
        <button type="button" class="btn btn-outline-danger" onClick={handleClearStorage}>Wyczyść pamięć</button>
      </div>
      {laps.length > 0 && (
        <ol className="list-group list-group-numbered mt-3">
          {laps.map((lap, index) => (<li key={index} className="list-group-item">{lap} s</li>))}
        </ol>
      )}
      </div>
    </div>
    </>
  )
}

export default App
