---
'@joemark0008/medkit': minor
---

session-timeout-dialog-banner: non-modal banner design of the session timeout warning. The same props as session-timeout-dialog as a sticky strip at the top of the page: the title, the time left in words in a polite live region (5-second steps over a minute, every second under), "Stay signed in" and "Sign out"; focus is not moved and the page stays usable; onExpire fires once at zero and the banner says the session has ended. Default/card/plain looks and dense. session-timeout-dialog now also exports the shared `useSessionCountdown` hook and `announced`.
