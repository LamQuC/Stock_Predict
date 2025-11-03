import React, { useEffect, useRef } from 'react';
import Ticket from './Ticket.js';
import Navigation from "../components/Navigation.js";

const TradingViewWidgetSW = () => {
  const widgetContainer = useRef(null);

  useEffect(() => {
    const handleScriptError = (e) => {
      console.error('Script loading error:', e);
      setTimeout(() => {
        window.location.reload();
      }, 1000); // Delay before reloading the page
    };

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-screener.js';
    script.async = true;
    script.innerHTML = JSON.stringify({
      "width": "100%",
      "height": "100%",
      "defaultColumn": "overview",
      "defaultScreen": "general",
      "market": "forex",
      "showToolbar": true,
      "colorTheme": "dark",
      "locale": "en"
    });

    script.onerror = handleScriptError;

    const container = widgetContainer.current;
    if (container) {
      container.appendChild(script);
    }

    // Clean up function
    return () => {
      if (container && container.contains(script)) {
        container.removeChild(script);
      } else {
        console.warn('Script not found in container. Reloading page.');
        window.location.reload();
      }
      script.onerror = null; // Clean up the error handler
    };
  }, []);

  return (
    <div className="tradingview-widget-container" style={{ width: '100%', height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Navigation />
      <div ref={widgetContainer} className="tradingview-widget-container__widget" style={{ width: '100%', height: 'calc(100vh - 64px)', overflow: 'auto' }}>
        <Ticket />
      </div>
      <div className="tradingview-widget-copyright">
      </div>
    </div>
  );
};

export default TradingViewWidgetSW;
