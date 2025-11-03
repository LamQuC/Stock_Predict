import React, { useEffect, useRef, memo } from 'react';
import Navigation from "../components/Navigation.js";

function TradingViewWidget() {
  const container = useRef();

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = `
      {
        "width": "100%",
        "height": "610",
        "autosize": true,
        "symbol": "NASDAQ:AAPL",
        "interval": "D",
        "timezone": "Etc/UTC",
        "theme": "dark",
        "style": "1",
        "locale": "en",
        "allow_symbol_change": true,
        "calendar": false,
        "support_host": "https://www.tradingview.com"
      }`;

    script.onerror = () => {
      // Handle the script loading error
      console.error("Failed to load TradingView script");
      window.location.reload();
    };

    if (container.current) {
      container.current.appendChild(script);
    }

    // Clean up function
    return () => {
      if (container.current && container.current.contains(script)) {
        container.current.removeChild(script);
      }
    };
  }, []); // Empty dependency array ensures this runs only once on mount

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Navigation />
      <div style={{ width: '100%', minHeight: '600px', marginTop: '20px', position: 'relative' }}>
        <div className="tradingview-widget-container" ref={container} style={{ width: '100%', height: '610px' }}>
          <div className="tradingview-widget-container__widget"></div>
        </div>
      </div>
    </div>
  );
}

export default memo(TradingViewWidget);
