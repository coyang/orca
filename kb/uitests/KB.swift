import XCTest

final class KB: XCTestCase {
  let app = XCUIApplication(bundleIdentifier: "com.stably.orca.mobile")
  let sb = XCUIApplication(bundleIdentifier: "com.apple.springboard")
  let env = ProcessInfo.processInfo.environment
  var variant: String { env["VARIANT"] ?? "x" }
  var step = 0

  func shot(_ name: String) {
    step += 1
    let file = "/tmp/kb-out/\(variant)-\(String(format: "%02d", step))-\(name).png"
    try? XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: file))
    print("KB: shot \(name)")
  }
  func dump(_ a: XCUIApplication, _ name: String) {
    try? a.debugDescription.write(toFile: "/tmp/kb-out/\(variant)-\(name).txt", atomically: true, encoding: .utf8)
  }
  func wait(_ s: Double) { Thread.sleep(forTimeInterval: s) }
  func at(_ x: CGFloat, _ y: CGFloat) -> XCUICoordinate {
    sb.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: x, dy: y))
  }

  func testSettings() {
    continueAfterFailure = true
    let s = XCUIApplication(bundleIdentifier: "com.apple.Preferences")
    s.launch(); wait(2)
    let row = s.staticTexts["Multitasking & Gestures"].firstMatch
    for _ in 0..<4 where !row.isHittable { s.swipeUp(); wait(0.5) }
    dump(s, "settings"); shot("settings")
    if row.exists { row.tap(); wait(2) }
    shot("multitasking"); dump(s, "multitasking")
    let w = s.staticTexts["Windowed Apps"].firstMatch
    if w.waitForExistence(timeout: 5) { w.tap(); wait(1) }
    shot("windowed"); s.terminate()
  }

  func testPair() {
    continueAfterFailure = true
    app.launch(); wait(6); shot("launched"); dump(app, "launched")
    app.open(URL(string: env["PAIR"]!)!); wait(4); shot("pair-link")
    let pair = app.buttons["Pair"].firstMatch
    if pair.waitForExistence(timeout: 10) { pair.tap() }
    wait(5); shot("paired"); dump(app, "paired")
  }

  func frames(_ tag: String) {
    let f = app.textFields.firstMatch
    print("KB: \(tag) app=\(app.frame) field=\(f.exists ? "\(f.frame)" : "none") keyboard=\(app.keyboards.firstMatch.exists ? "\(app.keyboards.firstMatch.frame)" : "none") sbkb=\(sb.keyboards.firstMatch.exists ? "\(sb.keyboards.firstMatch.frame)" : "none")")
  }

  func testKeyboard() {
    continueAfterFailure = true
    app.launch(); wait(5)
    let tab = app.buttons["Sessions"].firstMatch
    if tab.waitForExistence(timeout: 10) { tab.tap() }
    wait(2); shot("home"); dump(app, "home"); frames("home")
    // Shrink the window from its bottom-right corner so it ends well above a docked keyboard.
    let f = app.frame
    at(f.maxX - 3, f.maxY - 3).press(forDuration: 0.4, thenDragTo: at(f.minX + f.width * 0.85, f.minY + f.height * 0.5))
    wait(2); shot("shrunk"); frames("shrunk"); dump(app, "shrunk")
    let search = app.textFields.firstMatch
    if search.exists { search.tap() }
    wait(2); shot("keyboard-open"); frames("keyboard-open")
    let hide = app.keyboards.buttons["Hide keyboard"].firstMatch
    dump(app, "keyboard-open")
    if hide.exists { hide.tap(); wait(2); shot("hide-key"); frames("hide-key") }
    if search.exists { search.tap(); wait(2); frames("reopened") }
    // Grow the window over the open keyboard.
    let g = app.frame
    at(g.maxX - 3, g.maxY - 3).press(forDuration: 0.4, thenDragTo: at(g.maxX - 3, f.maxY - 40))
    wait(2); shot("grown-over-keyboard"); frames("grown")
    let h = app.frame
    at(h.maxX - 3, h.maxY - 3).press(forDuration: 0.4, thenDragTo: at(h.maxX - 3, h.minY + f.height * 0.5))
    wait(2); shot("shrunk-again"); frames("shrunk-again")
    let close = app.buttons["Close search"].firstMatch
    if close.exists { close.tap(); wait(2); shot("closed"); frames("closed") }
  }
}
