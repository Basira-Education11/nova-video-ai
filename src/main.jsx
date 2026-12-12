import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    console.error("NOVA startup error:", error);
  }
  render() {
    if (this.state.error) {
      return (
        <main style={{minHeight:"100vh",background:"#080b14",color:"#f5f6ff",fontFamily:"Arial,sans-serif",padding:"32px",direction:"rtl"}}>
          <h1>NOVA واجهت مشكلة أثناء التشغيل</h1>
          <p>ظهرت مشكلة داخل التطبيق. احتفظي بهذه الرسالة لإصلاحها:</p>
          <pre style={{whiteSpace:"pre-wrap",overflowWrap:"anywhere",background:"#151b2b",padding:"16px",borderRadius:"12px",color:"#ffb4b4"}}>{String(this.state.error?.message || this.state.error)}</pre>
          <button onClick={() => window.location.reload()} style={{padding:"12px 18px",border:0,borderRadius:"8px",background:"#477fff",color:"white"}}>إعادة تحميل</button>
        </main>
      );
    }
    return this.props.children;
  }
}

const root = document.getElementById("root");
if (root) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <AppErrorBoundary><App /></AppErrorBoundary>
    </React.StrictMode>
  );
}
