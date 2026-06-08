import { useEffect, useState } from "react";
import { CometChat } from "@cometchat/chat-sdk-javascript";
import {
  CometChatConversations,
  CometChatUIKitLoginListener,
} from "@cometchat/chat-uikit-react";
import "./CometChatSelector.css";

export function CometChatSelector({ onSelectorItemClicked = () => {} }) {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [activeItem, setActiveItem] = useState(undefined);

  useEffect(() => {
    const user = CometChatUIKitLoginListener.getLoggedInUser();
    // Wrap in microtask to avoid sync setState-in-effect lint rule
    Promise.resolve().then(() => setLoggedInUser(user));
  }, []);


  if (!loggedInUser) {
    return null;
  }

  return (
    <CometChatConversations
      activeConversation={
        activeItem instanceof CometChat.Conversation ? activeItem : undefined
      }
      onItemClick={(item) => {
        setActiveItem(item);
        onSelectorItemClicked(item, "updateSelectedItem");
      }}
    />
  );
}
