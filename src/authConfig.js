export const msalConfig = {
  auth: {
    clientId: "c609a6e1-bf78-487f-aa85-5bebe2ad475e",
    authority: "https://login.microsoftonline.com/5a698cb7-e913-440f-b334-d988c56da879",
    redirectUri: "http://localhost:3000",
  },
  cache: {
    cacheLocation: "sessionStorage",
    storeAuthStateInCookie: false,
  },
};

export const loginRequest = {
  scopes: ["User.Read"],
};
