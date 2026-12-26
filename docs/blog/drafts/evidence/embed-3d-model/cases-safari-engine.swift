import Cocoa
import WebKit
let names = ["index","octet","texthtml","cors","nocors","missing","previewpage","jsplain","nomodule","nosize","file"]
let js = """
window.addEventListener('error',e=>webkit.messageHandlers.l.postMessage('ERR '+(e.message||('resource '+(e.target&&e.target.src)))),true);
window.addEventListener('unhandledrejection',e=>webkit.messageHandlers.l.postMessage('REJ '+e.reason));
const ce=console.error;console.error=(...a)=>{webkit.messageHandlers.l.postMessage('CONSOLE '+a.map(String).join(' ').slice(0,200));ce(...a)};
document.addEventListener('DOMContentLoaded',()=>{const m=document.querySelector('model-viewer');
for(const k of ['load','error'])m.addEventListener(k,e=>webkit.messageHandlers.l.postMessage('EV '+k+' '+((e.detail&&e.detail.type)||'')));});
"""
class H: NSObject, WKScriptMessageHandler {
  var n = ""; var log: [String] = []
  func userContentController(_ u: WKUserContentController, didReceive m: WKScriptMessage) { log.append("\(m.body)") }
}
let app = NSApplication.shared; app.setActivationPolicy(.accessory)
var keep: [Any] = []; var done = 0
for (i, n) in names.enumerated() {
  let h = H(); h.n = n
  let c = WKWebViewConfiguration()
  c.websiteDataStore = .nonPersistent()
  c.userContentController.add(h, name: "l")
  c.userContentController.addUserScript(WKUserScript(source: js, injectionTime: .atDocumentStart, forMainFrameOnly: true))
  let w = NSWindow(contentRect: NSRect(x: 20 + i * 12, y: 20, width: 700, height: 660), styleMask: [.borderless], backing: .buffered, defer: false)
  let v = WKWebView(frame: NSRect(x: 0, y: 0, width: 700, height: 660), configuration: c)
  w.contentView = v; w.level = .normal; w.orderBack(nil)
  if n == "file" { let d = URL(fileURLWithPath: CommandLine.arguments[1]); v.loadFileURL(d.appendingPathComponent("file.html"), allowingReadAccessTo: d) }
  else { v.load(URLRequest(url: URL(string: "http://127.0.0.1:4601/\(n).html")!)) }
  keep.append(contentsOf: [h, w, v])
  DispatchQueue.main.asyncAfter(deadline: .now() + 14) {
    v.evaluateJavaScript("(()=>{const m=document.querySelector('model-viewer'),q=m.getBoundingClientRect();return [Math.round(q.width),Math.round(q.height),!!customElements.get('model-viewer'),m.loaded,document.visibilityState].join(' ')})()") { r, e in
      print(n, "=>", r ?? "\(String(describing: e))", "|", h.log.joined(separator: " || ")); done += 1
      if done == names.count { exit(0) } }
  }
}
DispatchQueue.main.asyncAfter(deadline: .now() + 25) { print("TIME UP"); exit(0) }
app.run()
