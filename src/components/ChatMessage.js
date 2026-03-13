import React from "react";

const ChatMessage = ({ message }) => {

  return (
    <div
      className={
        message.role === "user"
          ? "message user"
          : "message agent"
      }
    >

      {message.text}

    </div>
  );

};

export default ChatMessage;