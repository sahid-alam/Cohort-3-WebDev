import React, { useState, useRef, useEffect } from "react";
import { Clock } from "lucide-react";

export default function OTPVerification(){
  const [otp, setOtp ] = useState(["","","","","",""])
  const inputRefs = useRef([]);

  const [timeLeft, setTimeLeft] = useState(570); 
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  useEffect(()=>{
    let timer;
    if ( isTimerRunning && timeLeft > 0) {
    timer = setInterval(() => {
        setTimeLeft((prev) => prev > 0 ? prev -1 : 0)
      }, 1000);
    }

    return () =>{ if (timer) clearInterval(timer)}
  }, [isTimerRunning, timeLeft])

  // format time
  const formatTime =  (seconds)  => {
    const mins = Math.floor(seconds/60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const handleInputChange = (index, value) => {
    if (value.length > 1) return // single digits

    if ( value && !/^[0-9]*$/.test(value)) return

    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    //Auto-focus next input
    if ( value && index < 5){
      inputRefs.current[index + 1].focus()
    }
  }

  const handleKeyDown = (index, e) => { // index and event
    if ( e.key === 'Backspace') {
      // e.preventDefault();
      
      const newOtp = [...otp]
      
      // If current field has value
      if ( otp[index] ){
        newOtp[index] = '';
        setOtp(newOtp)
        // inputRefs.current[index - 1]?.focus(); // misbehave
      } else if ( index > 0 ) { // If current field is empty, move to previous
        newOtp[index -1] = ''
        setOtp(newOtp)
        inputRefs.current[index - 1]?.focus();
      }
    }
  }

  const handlePaste = (e) => {
    e.preventDefault();

    const pastedData = e.clipboardData.getData('text');
    const digits = (pastedData.match(/\d/g) || []).slice(0, 6);

    const newOtp = [...otp]
    digits.forEach( (digit, index) => {
      if (index<6) {
        newOtp[index] = digit
      }
    });
    setOtp(newOtp)

    //to focus the next empty input or the last input
    const nextEmptyIndex = newOtp.findIndex( val =>  val === '')
    const focusIndex = nextEmptyIndex !== -1 ? nextEmptyIndex : 5
    inputRefs.current[focusIndex]?.focus();
  }

  const isComplete = otp.every( val => val != '')

  const handleVerify = () => {
    if (isComplete) {
      setIsTimerRunning(false); // Stop the timer
      alert(`Verification code entered: ${otp.join('')}`);
      // Here actually make an API call
    }
  }
  const handleResend = () => {
    setOtp(['', '', '', '', '', '']);
    setIsTimerRunning(true); // Restart the timer
    setTimeLeft(570);
    inputRefs.current[0]?.focus();
  };



  return(
    <div className="h-screen m-0 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* for logo */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-teal-400 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded-sm flex items-center justify-center">
                <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
              </div>
            </div>
            <span className="text-2xl font-semibold text-white">Webinar.gg</span>
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-3xl font-bold text-white mb-8">
            Check Your Email For A Code
          </h1>
          <p className="text-blue-200 mb-8">
            Please enter the verification code sent to your email id{' '}
            <span className="font-medium">abcdefg@gmail.com</span>
          </p>

          <div className="flex justify-center space-x-3 mb-6">
            { otp.map( (digit, index) => (
              <input 
                key={index} 
                type="text" 
                value={digit}
                className="w-12 h-12 bg-blue-700/50 border border-blue-600 rounded-lg text-white text-center text-xl font-semibold focus:outline-none focus:ring-2 focus:ring-teal-400 focus:border-transparent transition-all duration-200"
                ref={ el => inputRefs.current[index] = el}
                maxLength="1"
                autoComplete="off"
                onChange={ e => handleInputChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
              />
            ))}
          </div>

          <div className="flex items-center justify-center text-blue-300 mb-8">
            <Clock className="w-4 h-4 mr-2" />
            <span className="text-sm">{formatTime(timeLeft)}</span>
          </div>
        </div>

        <button
          onClick={handleVerify}
          disabled={!isComplete}
          className={`w-full py-3 px-6 rounded-lg font-semibold text-lg transition-all duration-200 mb-6 ${
            isComplete
              ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer shadow-lg hover:shadow-xl'
              : 'bg-blue-400/10 text-blue-400 cursor-not-allowed'
          }`}
        >
          Verify
        </button>

        <p className="text-blue-300 text-sm flex justify-center">
          Can't find the email? Click {' '}
          <button
            onClick={handleResend}
            className="text-white underline hover:text-teal-400 transition-colors duration-200"
          >
            here
          </button>
          {'  '} to resend.
        </p>

      </div>
    </div>
  )
}