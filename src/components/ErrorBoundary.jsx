import { Component } from "react";
import Message from "./Message";

export default class ErrorBoundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error, info) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="mx-auto max-w-7xl px-4 sm:px-6">
        <Message
          as="h1"
          title="This page stopped working"
          action={
            <button
              type="button"
              className="button-red"
              onClick={() => window.location.reload()}
            >
              Reload the page
            </button>
          }
        >
          Your watchlist is safe. Reloading usually fixes it.
        </Message>
      </main>
    );
  }
}
