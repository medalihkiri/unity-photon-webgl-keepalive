# Unity Photon WebGL Keep-Alive & JS Utils

Production Unity WebGL `.jslib` + C# utilities solving hidden-tab Photon PUN disconnects and embedded HTML iframe overlays.

## How to Use

### Keep-Alive (`PhotonWebGLKeepAlive.cs` + `PhotonKeepAlive.jslib`)
1. Copy `Assets/` into a Unity WebGL project with **Photon PUN 2** and **TextMeshPro**.
2. Drop `Assets/PhotonBridge.prefab` into your initial scene (or attach `PhotonWebGLKeepAlive` to an active GameObject — `Awake()` renames it to `"PhotonBridge"` for JS `SendMessage`).
3. Build for **WebGL**. While `document.hidden` is true, JS polls every `1000 ms` and triggers `BackgroundTick()`, calling `LoadBalancingPeer.SendAcksOnly()` so Photon doesn't drop the client.

### Embedded Web Overlays (`Plugins/WebGL/JSUtils.jslib`)
Declare `[DllImport("__Internal")]` bindings in C# for `OpenTab(string url)` and `CloseWebsiteIframe()` to open or dismiss a sandboxed HTML `<iframe>` overlay above the WebGL canvas.

## Structure

- `Assets/PhotonWebGLKeepAlive.cs` — Unity bridge + optional TMP debug log
- `Assets/PhotonBridge.prefab` — Ready-to-drop prefab
- `Assets/Plugins/WebGL/PhotonKeepAlive.jslib` — `visibilitychange` + interval keep-alive
- `Assets/Plugins/WebGL/JSUtils.jslib` — Sandboxed iframe open/close helpers
