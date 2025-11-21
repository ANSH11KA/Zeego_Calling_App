import React, { useEffect, useRef } from "react";
import { ZIM } from "zego-zim-web";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";

function App() {
  const zpRef = useRef(null);
  const userID = "user" + Math.floor(Math.random() * 1000);
  const userName = "react_" + userID;
  const appID = 1689396160;
  const serverSecret = "061540830c3af989f7345e1d2f51c40d";
  const TOKEN = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    null,
    userID,
    userName
  );

  useEffect(() => {
    const zp = ZegoUIKitPrebuilt.create(TOKEN);
    zpRef.current = zp;
    zp.addPlugins({ ZIM });
  }, [TOKEN]);
  function invite(callType) {
    const targetUser = {
      userID: prompt("Enter callee's userId"),
      userName: prompt("Enter callee's userName"),
    };
    zpRef.current
      .sendCallInvitation({
        callees: [targetUser],
        callType,
        timeout: 60, // Timeout duration (second). 60s by default, range from [1-600s].
      })
      .then((res) => {
        console.warn(res);
      })
      .catch((err) => {
        console.warn(err);
      });
  }

  return (
    <div className="w-full h-screen bg-linear-to-b from-[#2f4e6e] to-black flex items-center justify-center">
      <div className="w-[500px] h-[400px] bg-[#0d1014] border-2 border-[#353434] flex flex-col items-center justify-center gap-5">
        <h2 className="text-white text-[20px]">
          <span className="text-blue-500">UserName:</span>
          {userName}
        </h2>
        <h2 className="text-white text-[20px]">
          <span className="text-blue-500">UserId:</span>
          {userID}
        </h2>
        <button
          className="w-[100px] h-[50px] bg-white text-black text-20px rounded-2xl"
          onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVoiceCall)}
        >
          Voice Call
        </button>
        <button
          className="w-[100px] h-[50px] bg-white text-black text-20px rounded-2xl"
          onClick={() => invite(ZegoUIKitPrebuilt.InvitationTypeVideoCall)}
        >
          Video Call
        </button>
      </div>
    </div>
  );
}

export default App;
