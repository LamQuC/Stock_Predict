import React, { Component } from 'react';

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught in ErrorBoundary: ", error, errorInfo);
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.hasError && !prevState.hasError) {
      setTimeout(() => {
        window.location.reload();
      }, 1000); // Delay before reloading the page
    }
  }

  render() {
    if (this.state.hasError) {
      return <h1>An error occurred. Reloading...</h1>;
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
