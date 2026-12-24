import XCTest

final class KB: XCTestCase {
  let app = XCUIApplication(bundleIdentifier: "com.stably.orca.mobile")
  let sb = XCUIApplication(bundleIdentifier: "com.apple.springboard")
  let env = ProcessInfo.processInfo.environment
  var variant: String { env["VARIANT"] ?? "x" }
  var step = 0
  var tag = ""
  let started = Date()

  func log(_ s: String) { print("KB: \(ISO8601DateFormatter().string(from: Date())) \(s)") }
  func shot(_ name: String) {
    step += 1
    let file = "/tmp/kb-out/\(variant)-\(tag)\(String(format: "%02d", step))-\(name).png"
    try? XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: file))
  }
  func dump(_ a: XCUIApplication, _ name: String) {
    try? a.debugDescription.write(toFile: "/tmp/kb-out/\(variant)-\(tag)\(name).txt", atomically: true, encoding: .utf8)
  }
  func wait(_ s: Double) { Thread.sleep(forTimeInterval: s) }
  func inApp(_ x: CGFloat, _ y: CGFloat) -> XCUICoordinate {
    app.coordinate(withNormalizedOffset: .zero).withOffset(CGVector(dx: x, dy: y))
  }

  func testSettings() {
    continueAfterFailure = true
    let s = XCUIApplication(bundleIdentifier: "com.apple.Preferences")
    s.launch(); wait(2)
    let row = s.staticTexts["Multitasking & Gestures"].firstMatch
    if row.waitForExistence(timeout: 10) { row.tap(); wait(2) }
    let w = s.staticTexts["Windowed Apps"].firstMatch
    if w.waitForExistence(timeout: 5) { w.tap(); wait(1) }
    shot("windowed"); s.terminate()
  }

  func testPair() {
    continueAfterFailure = true
    app.launch(); wait(6)
    app.open(URL(string: env["PAIR"]!)!); wait(4)
    let pair = app.buttons["Pair"].firstMatch
    if pair.waitForExistence(timeout: 15) { pair.tap() }
    wait(12); shot("paired"); dump(app, "paired")
  }

  func resize(_ w: CGFloat, _ h: CGFloat) {
    for _ in 0..<5 {
      let f = app.frame
      if abs(f.width - w) < 25 && abs(f.height - h) < 25 { break }
      let from = inApp(f.width - 4, f.height - 4)
      from.press(forDuration: 0.4, thenDragTo: from.withOffset(CGVector(dx: (w - f.width) / 2, dy: (h - f.height) / 2)))
      wait(1.2)
    }
  }
  func move(_ dy: CGFloat) {
    let from = inApp(app.frame.width / 2, 10)
    from.press(forDuration: 0.3, thenDragTo: from.withOffset(CGVector(dx: 0, dy: dy)))
    wait(1.8)
  }
  func state(_ name: String, _ field: XCUIElement) {
    let origin = inApp(0, 0).screenPoint
    let kb = sb.keyboards.firstMatch, akb = app.keyboards.firstMatch
    log("\(tag)\(name) window=\(app.frame.size) origin=\(origin) field=\(field.exists ? "\(field.frame)" : "none") gapBelow=\(field.exists ? app.frame.height - field.frame.maxY : -1) keyboard=\(akb.exists ? "\(akb.frame)" : kb.exists ? "sb \(kb.frame)" : "none")")
    shot(name)
  }

  /// The issue's steps on one text field, then the window moves and closes a resize alone doesn't cover.
  func scenario(_ field: XCUIElement, close: () -> Void) {
    resize(700, 560); move(-600); state("a-small-at-top", field)
    guard field.exists else { dump(app, "nofield"); return }
    field.tap(); wait(2); state("b-keyboard-outside", field); dump(app, "keyboard")
    move(330); state("c-moved-down-over-keyboard", field)
    move(-600); state("d-moved-back-up", field)
    let hide = [app.keyboards.buttons["Hide keyboard"].firstMatch, sb.keyboards.buttons["Hide keyboard"].firstMatch,
      app.buttons["Hide keyboard"].firstMatch, app.keyboards.buttons["dismiss"].firstMatch].first { $0.exists }
    log("hide key \(hide != nil)")
    hide?.tap(); wait(2); state("e-hidden-by-key", field)
    resize(700, 1000); state("f-grown-after-hide", field)
    field.tap(); wait(2); state("g-keyboard-overlaps", field)
    resize(700, 560); state("h-shrunk-with-keyboard", field)
    close(); wait(2); state("i-closed", field)
  }

  func testHome() {
    continueAfterFailure = true; tag = "home-"
    app.launch(); wait(6)
    let tab = app.buttons["Sessions"].firstMatch
    if tab.waitForExistence(timeout: 10) { tab.tap() }
    wait(3); shot("start"); dump(app, "start")
    scenario(app.textFields.firstMatch) {
      let c = app.buttons["Close search"].firstMatch; if c.exists { c.tap() }
    }
  }

  func openChat() {
    app.launch(); wait(6)
    let tab = app.buttons["Sessions"].firstMatch
    if tab.waitForExistence(timeout: 10) { tab.tap() }
    wait(3)
    let row = app.descendants(matching: .any).matching(NSPredicate(format: "label CONTAINS[c] 'login-form'")).firstMatch
    if row.waitForExistence(timeout: 10) { row.tap() }
    _ = app.webViews.textViews.firstMatch.waitForExistence(timeout: 60)
    wait(3); shot("chat"); dump(app, "chat")
  }

  func testHost() {
    continueAfterFailure = true; tag = "host-"
    openChat()
    scenario(app.webViews.textViews.firstMatch) { inApp(app.frame.width * 0.7, 150).tap() }
    // The sidebar's own search field, and its last row.
    let search = app.webViews.textFields.firstMatch
    if search.exists {
      state("j-sidebar", search); search.tap(); wait(2); state("k-sidebar-search", search); dump(app, "sidebar")
      let c = app.buttons["Close search"].firstMatch; if c.exists { c.tap(); wait(1) }
      for _ in 0..<4 { inApp(120, 400).press(forDuration: 0.05, thenDragTo: inApp(120, 120)); wait(0.6) }
      wait(1); state("l-sidebar-scrolled-to-end", search); dump(app, "sidebar-end")
    }
  }

  func drag(_ p: [[Double]]) { var e: NSError?; _ = DZDrag(p.map { $0.map { NSNumber(value: $0) } }, &e) }

  func testPhone() {
    continueAfterFailure = true; tag = "phone-"
    app.launch(); wait(6)
    let tab = app.buttons["Sessions"].firstMatch
    if tab.waitForExistence(timeout: 10) { tab.tap() }
    wait(3)
    let s = app.textFields.firstMatch
    state("a-home", s); if s.exists { s.tap(); wait(2); state("b-home-search", s) }
    let c = app.buttons["Close search"].firstMatch; if c.exists { c.tap(); wait(2); state("c-home-closed", s) }
    openChat()
    let m = app.webViews.textViews.firstMatch
    guard m.exists else { return }
    state("d-chat", m); m.tap(); wait(2); state("e-chat-keyboard", m); dump(app, "keyboard")
    let x = 200.0, h = Double(app.frame.height)
    var top = Double(m.frame.minY) - 14
    // Down and back up, then all the way down.
    drag([[x, top - 160, 0], [x, top + 160, 0.7], [x, top + 160, 0.9], [x, top - 40, 1.4]]); wait(1.5); state("f-drag-cancelled", m)
    top = Double(m.frame.minY) - 14
    drag([[x, top - 160, 0], [x, h - 6, 1.0]]); wait(1.5); state("g-drag-dismissed", m)
    m.tap(); wait(2); state("h-chat-keyboard-again", m)
    inApp(200, 200).tap(); wait(2); state("i-chat-tapped-away", m)
  }
}
