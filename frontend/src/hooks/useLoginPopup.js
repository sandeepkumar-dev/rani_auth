import { useState, useEffect } from 'react';

const useLoginPopup = () => {
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    // Check if popup has been shown in this session
    const hasSeenPopup = sessionStorage.getItem('loginPopupShown');
    
    if (!hasSeenPopup) {
      setShowPopup(true);
      sessionStorage.setItem('loginPopupShown', 'true');
    }
  }, []);

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  const resetPopup = () => {
    sessionStorage.removeItem('loginPopupShown');
    setShowPopup(false);
  };

  return {
    showPopup,
    handleClosePopup,
    resetPopup
  };
};

export default useLoginPopup;