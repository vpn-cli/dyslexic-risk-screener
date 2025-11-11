import React from "react";
import { AlertCircle } from "lucide-react";

/**
 * Error Boundary component for graceful error handling
 * Wraps the entire app to catch rendering errors
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
            backgroundColor: "#FAFAFA",
            fontFamily: "Lexend Deca, sans-serif",
            lineHeight: "1.8",
          }}
        >
          <div
            style={{
              maxWidth: "600px",
              textAlign: "center",
              padding: "3rem",
              backgroundColor: "#FFF",
              borderRadius: "1rem",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
              border: "2px solid #F5222D",
            }}
          >
            <div style={{ marginBottom: "1.5rem" }}>
              <AlertCircle
                size={48}
                style={{ color: "#F5222D", margin: "0 auto" }}
              />
            </div>

            <h1
              style={{
                fontSize: "28px",
                color: "#333333",
                marginBottom: "1rem",
                letterSpacing: "0.1em",
              }}
            >
              Oops! Something went wrong
            </h1>

            <p
              style={{
                fontSize: "16px",
                color: "#666666",
                marginBottom: "2rem",
                lineHeight: "1.8",
                letterSpacing: "0.05em",
              }}
            >
              We encountered an unexpected error. Please try refreshing the page
              or starting over.
            </p>

            {process.env.NODE_ENV === "development" && this.state.error && (
              <details
                style={{
                  marginBottom: "2rem",
                  textAlign: "left",
                  padding: "1rem",
                  backgroundColor: "#F9F9F9",
                  borderRadius: "0.5rem",
                  border: "1px solid #E0E0E0",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    fontWeight: "600",
                    color: "#333333",
                    fontSize: "14px",
                  }}
                >
                  Error Details (Development Only)
                </summary>
                <pre
                  style={{
                    marginTop: "1rem",
                    overflow: "auto",
                    fontSize: "12px",
                    color: "#F5222D",
                  }}
                >
                  {this.state.error.toString()}
                  {"\n\n"}
                  {this.state.errorInfo?.componentStack}
                </pre>
              </details>
            )}

            <div
              style={{ display: "flex", gap: "1rem", justifyContent: "center" }}
            >
              <button
                onClick={this.handleReset}
                style={{
                  padding: "0.75rem 2rem",
                  fontSize: "16px",
                  backgroundColor: "#4A90E2",
                  color: "white",
                  border: "none",
                  borderRadius: "0.5rem",
                  cursor: "pointer",
                  fontWeight: "600",
                  lineHeight: "1.8",
                  letterSpacing: "0.05em",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.opacity = "0.9")}
                onMouseLeave={(e) => (e.target.style.opacity = "1")}
              >
                Try Again
              </button>
              <button
                onClick={() => (window.location.href = "/")}
                style={{
                  padding: "0.75rem 2rem",
                  fontSize: "16px",
                  backgroundColor: "#F5222D",
                  color: "white",
                  border: "none",
                  borderRadius: "0.5rem",
                  cursor: "pointer",
                  fontWeight: "600",
                  lineHeight: "1.8",
                  letterSpacing: "0.05em",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.opacity = "0.9")}
                onMouseLeave={(e) => (e.target.style.opacity = "1")}
              >
                Go Home
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
