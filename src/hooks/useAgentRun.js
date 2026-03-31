import { useState, useEffect, useCallback, useRef } from 'react';
import runSuccess from '../../mock/fixtures/run_success.json';
import runError from '../../mock/fixtures/run_error.json';

const FIXTURES = {
  success: runSuccess,
  error: runError,
  none: []
};

export function useAgentRun(fixtureType) {
  const [events, setEvents] = useState([]);
  const [status, setStatus] = useState('idle'); // idle, running, complete, failed
  const [elapsedTime, setElapsedTime] = useState(0);
  const timerRef = useRef(null);
  const eventsRef = useRef([]);

  const startRun = useCallback(() => {
    const fixture = FIXTURES[fixtureType];
    if (!fixture || fixture.length === 0) {
      setEvents([]);
      setStatus('idle');
      setElapsedTime(0);
      return;
    }

    setEvents([]);
    setStatus('running');
    setElapsedTime(0);
    
    const startTimeStamp = fixture[0].timestamp;
    const realStartTime = Date.now();

    // Reset timer
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setElapsedTime(Date.now() - realStartTime);
    }, 100);

    // Schedule events
    fixture.forEach(event => {
      const delay = event.timestamp - startTimeStamp;
      const timeoutId = setTimeout(() => {
        setEvents(prev => [...prev, event]);
        
        if (event.type === 'run_complete') {
          setStatus('complete');
          if (timerRef.current) clearInterval(timerRef.current);
        } else if (event.type === 'run_error') {
          setStatus('failed');
          if (timerRef.current) clearInterval(timerRef.current);
        }
      }, delay);
      eventsRef.current.push(timeoutId);
    });
  }, [fixtureType]);

  const resetRun = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    eventsRef.current.forEach(id => clearTimeout(id));
    eventsRef.current = [];
    setEvents([]);
    setStatus('idle');
    setElapsedTime(0);
  }, []);

  useEffect(() => {
    resetRun();
    if (fixtureType !== 'none') {
      startRun();
    }
    return () => resetRun();
  }, [fixtureType, startRun, resetRun]);

  return {
    events,
    status,
    elapsedTime,
    resetRun
  };
}
