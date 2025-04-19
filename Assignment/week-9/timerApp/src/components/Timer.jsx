import React, { useState, useEffect, useRef} from 'react'
import { calculateTime, formatTime } from "../utils/auxiliaryFunctions";
import style from "./Timer.module.css"

const Timer = () => {
  const [ time, setTime ] = useState(0);
  const [ initialTime, setInitialTime ] = useState(0)
  const [ isRunning, setIsRunning ] = useState(false);
  const [ editState, setEditState ] = useState({ field: null, value: '00'});

  const hourRef = useRef(null);
  const minuteRef = useRef(null);
  const secondRef = useRef(null);  



  // console.log(time)
  // Effect to update the progress bar as time counts down
  useEffect(() => {
    const progress = initialTime > 0 ? 100 - (time / initialTime) * 100 : 0;
    document.documentElement.style.setProperty('--progress', `${progress}%`);
  }, [time, initialTime]);

  // Effect to handle timer countdown when it is running
  useEffect(() => {
    let interval = null
    if(isRunning && time > 0) {
      interval = setInterval(() => {
        setTime( prevTime => prevTime - 1) 
        console.log(time)
      }, 1000);
    } else if (time === 0) {
      setIsRunning(false); // Stop the timer when it reaches 0
    }

    return () => { if(interval) clearInterval(interval) } 
  }, [isRunning, time] )

  // Function to handle editing of time fields
  function handleEditField(field, value){

    if(editState.field === field) {
      // Finish editing and save value
      // Convert the edited value to a number
      const numericValue = parseInt(value);
      
      // Create a new time object with updated field
      const newTime = {
        ...formatTime(time),
        [field]: numericValue.toString()
        // .padStart(2, '0')
      };

      // Use the auxiliary function to calculate the total time in seconds
      const calculatedTime = calculateTime(newTime.hours, newTime.minutes, newTime.seconds)

      // Update time and initial time with the new calculated value
      setTime(calculatedTime)
      setInitialTime(calculatedTime)

      // Reset editing state
      setEditState({ field: null, value: '' });

    } else {
      // Start editing the field
      setIsRunning(false)
      setEditState({ field, value: formatTime(time)[field].replace(/^0+/, '')}); 
      // Set field and remove leading zeros for easier editing
    }
  }

  // Handle input changes for editing time fields (allow only numbers) and auto fouc shift
  const handleInputChange = (e) => {
    let value = e.target.value.replace(/\D/g, '').slice(0, 2); // Allow only numbers, max 2 digits

    
    if ( value.length <= 2 ) {
      setEditState((prevState) => ({ ...prevState, value })); // Update only the value in editState
      // Add max cap validation

       const num = parseInt(value, 10);

       if (!isNaN(num)) {

        //  if (editState.field === 'hours') {
        //    value = Math.min(num, 99).toString();
        //  } else {
        //    value = Math.min(num, 59).toString();
        //  }

        const max = editState.field === 'hours' ? 99 : 59;
        if (num > max) value = max.toString().padStart(2, '0')
       }

      if (value.length == 2){

        const newVal = value

        if (editState.field === 'hours'){

          minuteRef.current?.focus();
          handleEditField('hours',newVal); // save hours & go to minutes
          setTimeout(() => { handleEditField('minutes') }, 0);
          // Wait until the current call stack is done,
          // Then execute handleEditField('minutes').

        } else if ( editState.field === 'minutes') {

          secondRef.current?.focus();
          handleEditField('minutes', newVal);
          setTimeout(() => { handleEditField('seconds') }, 0);

        } else if ( editState.field === 'seconds') {
          handleEditField('seconds', newVal) // final save

        }
      }
    }


  }

  const { hours, minutes, seconds } = formatTime(time)


  return (

    <div className={style.timerApp}>
      <div className={style.timerDisplay}>
        <div className={style.timerCircle}>
        <div className={style.timerTime}>
            {editState.field === 'hours' ? (
              <input
                ref={hourRef}
                className={style.timeInput}
                type="text"
                value={editState.value}
                onChange={handleInputChange}
                onBlur={() => handleEditField('hours')}
                autoFocus
              />
            ) : (
              <span className={style.timeUnit} onClick={() => handleEditField('hours')}>
                {hours}
              </span>
            )}
            :
            {editState.field === 'minutes' ? (
              <input
                ref={minuteRef}
                className={style.timeInput}
                type="text"
                value={editState.value}
                onChange={handleInputChange}
                onBlur={() => handleEditField('minutes')}
                autoFocus
              />
            ) : (
              <span className={style.timeUnit} onClick={() => handleEditField('minutes')}>
                {minutes}
              </span>
            )}
            :
            {editState.field === 'seconds' ? (
              <input
                ref={secondRef}
                className={style.timeInput}
                type="text"
                value={editState.value}
                onChange={handleInputChange}
                onBlur={() => handleEditField('seconds')}
                autoFocus
              />
            ) : (
              <span className={style.timeUnit} onClick={() => handleEditField('seconds')}>
                {seconds}
              </span>
            )}
        </div>

        </div>
      </div>

      <div className={style.actionButtons}>
          <button className={style.actionButton} disabled={time === 0} onClick={() => setIsRunning(!isRunning)}>
                {isRunning ? 'Pause' : 'Start'} {/* Toggle between Start and Pause */}
          </button>
          <button className={style.actionButton} onClick={() => { setTime(0); setInitialTime(0); setIsRunning(false); }}>
                Reset {/* Reset the timer */}
          </button>
      </div>
   </div>
  )
}

export default Timer