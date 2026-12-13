import { Component, useState, useEffect, useRef } from "react";
export function Retry({ run }) {
  return (
    <div role="alert" className="bg-white text-black text-sm p-3">
      A stitch slipped.{" "}
      <button type="button" className="underline font-bold" onClick={run}>
        Retry
      </button>
    </div>
  );
}
export class Boundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <Retry run={() => this.setState({ failed: false })} />
    ) : (
      this.props.children
    );
  }
}
export function Action({ run, ...props }) {
  const [failed, fail] = useState(false),
    [busy, wait] = useState(false);
  async function start() {
    wait(true);
    fail(false);
    try {
      await run();
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }
  return (
    <Boundary>
      {failed ? (
        <Retry run={start} />
      ) : (
        <button
          type="button"
          {...props}
          disabled={busy || props.disabled}
          onClick={start}
        />
      )}
    </Boundary>
  );
}
export function Panel({ children, close, title }) {
  const ref = useRef();
  useEffect(() => {
    const node = ref.current;
    node.showModal();
    return () => node.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className="ash-panel"
    >
      <section className="p-6">
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="float-right text-xl px-2"
        >
          ×
        </button>
        <h2 className="text-xl font-serif italic mb-5">{title}</h2>
        <Boundary>{children}</Boundary>
      </section>
    </dialog>
  );
}
