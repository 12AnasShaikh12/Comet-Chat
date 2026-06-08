import { useEffect, useState } from "react";
import { CometChat } from "@cometchat/chat-sdk-javascript";
import {
  CometChatMessageComposer,
  CometChatMessageHeader,
  CometChatMessageList,
} from "@cometchat/chat-uikit-react";
import "./App.css";
import { CometChatSelector } from "./cometchat/CometChatSelector";
import { initializeCometChat, loginCometChat } from "./cometchat/cometchatService";

function App() {
  const [isReady, setIsReady] = useState(false);
  const [initError, setInitError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(undefined);
  const [selectedGroup, setSelectedGroup] = useState(undefined);

  const uid =
  new URLSearchParams(window.location.search).get("uid") ||
  "cometchat-uid-1";

  useEffect(() => {
    let isMounted = true;

    const run = async () => {
      if (!uid) {
        if (!isMounted) return;
        setInitError(new Error("Missing uid query parameter"));
        setIsReady(true);
        return;
      }

      try {
        await initializeCometChat();
        await loginCometChat(uid);
        if (isMounted) setIsReady(true);
      } catch (error) {
        if (isMounted) {
          setInitError(error);
          setIsReady(true);
        }
      }
    };

    run();

    return () => {
      isMounted = false;
    };
  }, [uid]);


  if (!isReady) {
    return (
      <div className="chat-loading">
        <div className="chat-loading__card">
          <p>Connecting to CometChat...</p>
          <p className="chat-loading__subtext">This should only take a moment.</p>
        </div>
      </div>
    );
  }

  if (initError) {
    return (
      <div className="chat-loading">
        <div className="chat-loading__card chat-loading__card--error">
          <p>CometChat failed to initialize.</p>
          <p className="chat-loading__subtext">
            {initError.message === "Missing uid query parameter"
              ? "Add ?uid=cometchat-uid-1 to the URL."
              : "Check your App ID, Region, and Auth Key."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-shell">
      <header className="chat-header">
        <div>
          <p className="chat-header__eyebrow">CometChat UI Kit</p>
          <h1>Inbox</h1>
          <p className="chat-header__subtext">
            Signed in as <span>{uid}</span>
          </p>
        </div>
      </header>

      <div className="conversations-with-messages">
        <div className="conversations-wrapper">
          <CometChatSelector
            onSelectorItemClicked={(activeItem) => {
              let item = activeItem;

              if (activeItem instanceof CometChat.Conversation) {
                item = activeItem.getConversationWith();
              }

              if (item instanceof CometChat.User) {
                setSelectedUser(item);
                setSelectedGroup(undefined);
              } else if (item instanceof CometChat.Group) {
                setSelectedUser(undefined);
                setSelectedGroup(item);
              } else {
                setSelectedUser(undefined);
                setSelectedGroup(undefined);
              }
            }}
          />
        </div>

        {selectedUser || selectedGroup ? (
          <div className="messages-wrapper">
            <CometChatMessageHeader user={selectedUser} group={selectedGroup} />
            <CometChatMessageList user={selectedUser} group={selectedGroup} />
            <CometChatMessageComposer user={selectedUser} group={selectedGroup} />
          </div>
        ) : (
          <div className="empty-conversation">
            Select a conversation to start chatting
          </div>
        )}
      </div>
    </div>
  );
}

export default App;

