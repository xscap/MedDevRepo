import { useState, useEffect } from 'react';
import './time.css';

const Time = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');

    return { hours, minutes, seconds };
  };

  const { hours, minutes, seconds } = formatTime(time);

  return (
    <div className="time-container">
      
      <div className="time-display">
        <span className="time-unit">{hours}</span>
        <span className="time-colon">:</span>
        <span className="time-unit">{minutes}</span>
        <span className="time-colon">:</span>
        <span className="time-unit">{seconds}</span>
      </div>
    </div>
  );
};

export default Time;
