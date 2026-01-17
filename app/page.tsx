// front end
"use client";

import { useState, useEffect, useRef } from "react";
// import { io } from "socket.io-client";
import { socket } from "@/lib/socket";
import { emit } from "process";

console.log(socket);
export default function ControlPage() {
  const [connected, setConnected] = useState(false);
  const [host, setHost] = useState("");
  const [speed, setSpeed] = useState(50);
  const [log, setLog] = useState<string[]>([]);
  const [status, setStatus] = useState("OFF");
  const [time , setTime] = useState(new Date());

  // const [ws, setWs] = useState<WebSocket | null>(null);
  const urlRef = useRef<HTMLInputElement>(null);

  function addLog(msg: string, tag = "[SYS]") {
    const time = new Date().toLocaleTimeString();
    setLog((prev) => [`[${time}] ${tag} ${msg}`, ...prev.slice(0, 200)]);
  }

  function sendCommand(payload: {cmder : string , state : string}) : void {
    const txt = JSON.stringify(payload.cmder);
    if (!connected) {
      addLog("Chưa kết nối Socket.IO", "[WARN]");
      return;
    }
    socket.emit("toCSharp", { command: payload.cmder, speed, state: payload.state });
    addLog(`Send command: ${payload.cmder} , ${payload.state}`, "[WEB]");
  }
function Clock() {

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000); // cập nhật mỗi giây

    return () => clearInterval(timer);
  }, []);

  return (
    <div style={{ color: host ? "green" : "red" }}>
      {time.toLocaleTimeString()} | {time.toLocaleDateString()}
    </div>
  );
}
 
  // const handleConnect = () => {
  //   const url = urlRef.current?.value?.trim();
  //   if (!url) return addLog("Vui lòng nhập URL", "[ERR]");
  //   if (url.startsWith("ws://") || url.startsWith("wss://")) {
  //     try {
  //       const socket = new WebSocket(url);
  //       setWs(socket);
  //       socket.onopen = () => {
  //         setConnected(true);
  //         setHost(url);
  //         addLog("Đã kết nối WS", "[WS]");
  //       };
  //       socket.onclose = () => {
  //         setConnected(false);
  //         addLog("Đã ngắt kết nối WS", "[WS]");
  //       };
  //       socket.onmessage = (e) => {
  //         addLog("Recv: " + e.data, "[WS]");
  //         try {
  //           const j = JSON.parse(e.data);
  //           if (j.status) setStatus(j.status.toUpperCase());
  //         } catch {}
  //       };
  //     } catch (e) {
  //       addLog("Lỗi kết nối WS: " + e, "[ERR]");
  //     }
  //   }
  // };

  // const handleDisconnect = () => {
  //   socket.close();
  //   setConnected(false);
  //   addLog("Đã ngắt kết nối", "[UI]");
  // };

  // 🔌 KẾT NỐI SOCKET.IO
  
 useEffect(() => {
  socket.connect();

  socket.on("connect", () => {
    setConnected(true);
    addLog("Socket.IO connected", "[SOCKET]");
    socket.emit("fromWeb", { msg: "Hello from Next.js front end!" });
  });

  const onForceDisconnect = () => {
    setConnected(false);
    addLog("Socket.IO disconnected", "[SOCKET]");
    socket.emit("fromWeb", { msg: "Goodbye from Next.js front end!" });
    socket.disconnect();
  };

  const onAllowReconnect = () => {
    socket.connect();
    setConnected(true);
    addLog("Socket.IO reconnected", "[SOCKET]");
    socket.emit("fromWeb", { msg: "Next.js front end has reconnected" });
  };

  const onSensorData = (data: any) => {
    addLog("Recv sensor: " + JSON.stringify(data), "[PLC]");
  };

  // đăng ký listener
  
  socket.on("forceDisconnect", onForceDisconnect);
  socket.on("allowReconnect", onAllowReconnect);
  socket.on("sensorData", onSensorData);

  // cleanup
  return () => {
    socket.off("connect");
    socket.off("forceDisconnect", onForceDisconnect);
    socket.off("allowReconnect", onAllowReconnect);
    socket.off("sensorData", onSensorData);
    socket.disconnect();
  };
}, []);


  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-6 font-sans">
      <header className="flex items-center justify-between border-b border-slate-700 pb-4 mb-6">
        <div>
          <h1 className="text-xl font-semibold text-cyan-400">Giao diện điều khiển — Next.js</h1>
          <p className="text-sm text-slate-400">Kết nối WebSocket / REST</p>
          <Clock />
        </div>
        <div className="flex items-center gap-2">
          <div
            className={`w-3 h-3 rounded-full ${
              connected ? "bg-green-400" : "bg-red-500"
            } animate-pulse`}
          ></div>
          <span className="text-sm">{connected ? host : "Chưa kết nối"}</span>
        </div>
      </header>

      <main className="max-w-3xl mx-auto space-y-6">
        {/* Kết nối */}
        <div className="bg-slate-800 p-4 rounded-lg shadow">
          <label className="block text-sm mb-2">WebSocket / REST endpoint</label>
          <div className="flex gap-3">
            <input
              ref={urlRef}
              defaultValue="ws://192.168.4.1:81"
              placeholder="ws://192.168.4.1:81"
              className="flex-1 p-2 rounded bg-slate-900 border border-slate-700 text-slate-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            {/* <button
              onClick={handleConnect}
              className="bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold px-4 py-2 rounded"
            >
              Kết nối
            </button>
            <button
              onClick={handleDisconnect}
              className="border border-slate-500 text-slate-300 px-4 py-2 rounded hover:bg-slate-700"
            >
              Ngắt
            </button> */}
          </div>
        </div>

        {/* Điều khiển bật tắt */}
        <label className=" block text-sm mb-2">Điều khiển</label>
        <div className="flex bg-slate-800 justify-center p-4 rounded-lg shadow">

          <div className="flex gap-10">
            <button
              onClick={() => sendCommand({ cmder: "on", state: "ON" })}
              className="bg-green-500 hover:bg-green-400 text-slate-900 font-semibold px-4 py-2 rounded"
            >
              Bật
            </button>
            <button
              onClick={() => sendCommand({ cmder: "off", state: "OFF" })}
              className="bg-red-500 hover:bg-red-400 text-white font-semibold px-4 py-2 rounded"
            >
              Tắt
            </button>
            <button
              onClick={() => sendCommand({ cmder: "toggle", state: status === "ON" ? "OFF" : "ON" })}
              className="border border-slate-500 text-slate-300 px-4 py-2 rounded hover:bg-slate-700"
            >
              Chuyển
            </button>
          </div>
        </div>

        {/* Điều khiển tốc độ */}
        <div className="bg-slate-800 p-4 rounded-lg shadow">
          <label className="block text-sm mb-2">Điều khiển tốc độ</label>
          <input
            type="range"
            min="0"
            max="100"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full accent-cyan-500"
          />
          <div className="flex justify-between mt-2">
            <span className="text-sm text-slate-400">Tốc độ: {speed}%</span>
            <button
              onClick={() => sendCommand({ cmder: "speed", state: speed === 0 ? "Động cơ đang dừng" : `Tốc độ đặt: ${speed}%` })}
              className="border border-cyan-500 text-cyan-400 px-4 py-1 rounded hover:bg-cyan-900"
            >
              Gửi
            </button>
          </div>
        </div>

        {/* Trạng thái */}
        <div className="bg-slate-800 p-4 rounded-lg text-center shadow">
          <p className="text-slate-400 text-sm mb-1">Trạng thái thiết bị</p>
          <p
            className={`text-2xl font-bold ${
              status === "ON" ? "text-green-400" : "text-red-400"}`}
          >
            {status}
          </p>
        </div>

        {/* Log */}
        <div className="bg-slate-800 p-4 rounded-lg shadow">
          <label className="block text-sm mb-2">Log</label>
          <div className="bg-slate-900 rounded p-2 h-48 overflow-y-auto text-xs text-slate-300 font-mono">
            {log.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
