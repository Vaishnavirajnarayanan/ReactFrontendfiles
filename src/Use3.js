import React, { useState, useEffect } from 'react';

function Use3() {
  const [message, setMessage] = useState(
    'https://images.pexels.com/photos/28954309/pexels-photo-28954309.jpeg'
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setMessage((img) =>
        img ===
        'https://images.pexels.com/photos/28954309/pexels-photo-28954309.jpeg'
          ? 'https://images.pexels.com/photos/31739469/pexels-photo-31739469.jpeg'
          : 'https://images.pexels.com/photos/28954309/pexels-photo-28954309.jpeg'
      );
    }, 2000); // change every 2 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ textAlign: 'center', marginTop: '0px' }}>
      <h1>Golden Retriever</h1>

      <img
        src={message}
        alt="Golden Retriever"
        style={{
          width: '600px',
          height: '600px'
        }}
      />
    </div>
  );
}

export default Use3;