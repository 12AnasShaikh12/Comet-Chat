import {
  CometChatUIKit,
  UIKitSettingsBuilder,
} from "@cometchat/chat-uikit-react";
import { COMETCHAT_CONSTANTS } from "./cometchatConstants";

let initPromise = null;

export const initializeCometChat = () => {
  if (!initPromise) {
    const uiKitSettings = new UIKitSettingsBuilder()
      .setAppId(COMETCHAT_CONSTANTS.APP_ID)
      .setRegion(COMETCHAT_CONSTANTS.REGION)
      .setAuthKey(COMETCHAT_CONSTANTS.AUTH_KEY)
      .subscribePresenceForAllUsers()
      .build();

    initPromise = CometChatUIKit.init(uiKitSettings);
  }

  return initPromise;
};

export const loginCometChat = async (uid) => {
  const loggedInUser = await CometChatUIKit.getLoggedinUser();
  if (loggedInUser) {
    return loggedInUser;
  }

  return CometChatUIKit.login(uid);
};
