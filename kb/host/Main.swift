import UIKit
@main class AppDelegate: UIResponder, UIApplicationDelegate {
  func application(_ a: UIApplication, configurationForConnecting s: UISceneSession, options: UIScene.ConnectionOptions) -> UISceneConfiguration {
    let c = UISceneConfiguration(name: nil, sessionRole: s.role); c.delegateClass = SceneDelegate.self; return c
  }
}
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?
  func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options: UIScene.ConnectionOptions) {
    let w = UIWindow(windowScene: scene as! UIWindowScene); w.rootViewController = VC(); w.makeKeyAndVisible(); window = w
  }
}
final class VC: UIViewController {
  let field = UITextField(); var frame: CGRect = .zero
  override func viewDidLoad() {
    super.viewDidLoad(); view.backgroundColor = .white
    field.borderStyle = .roundedRect; field.placeholder = "probe"; field.translatesAutoresizingMaskIntoConstraints = false; view.addSubview(field)
    NSLayoutConstraint.activate([field.leadingAnchor.constraint(equalTo: view.leadingAnchor, constant: 80), field.widthAnchor.constraint(equalToConstant: 300), field.topAnchor.constraint(equalTo: view.topAnchor, constant: 200)])
    for n in [UIResponder.keyboardWillShowNotification, UIResponder.keyboardDidShowNotification, UIResponder.keyboardWillHideNotification, UIResponder.keyboardDidHideNotification, UIResponder.keyboardWillChangeFrameNotification, UIResponder.keyboardDidChangeFrameNotification] {
      NotificationCenter.default.addObserver(forName: n, object: nil, queue: .main) { [weak self] x in
        guard let self, let w = self.view.window else { return }
        let u = x.userInfo ?? [:]; self.frame = (u[UIResponder.keyboardFrameEndUserInfoKey] as? CGRect) ?? .zero
        let extra = u.map { "\($0.key)=\($0.value)" }.sorted().joined(separator: "; ")
        NSLog("KB78142 %@ guide=%@ screen=%@ obj=%@ info: %@", String(n.rawValue.dropFirst(10)), "\(w.keyboardLayoutGuide.layoutFrame)", "\(type(of: x.object))", "\(String(describing: x.object))", extra)
      }
    }
    Timer.scheduledTimer(withTimeInterval: 1.5, repeats: true) { [weak self] _ in
      guard let self, let w = self.view.window else { return }
      let wins = (w.windowScene?.windows ?? []).map { "\(type(of: $0)):\($0.frame.size):hidden=\($0.isHidden)" }.joined(separator: ",")
      NSLog("KB78142 tick win=%@ guide=%@ safe=%@ first=%d inputAssistant=%@ windows=%@", "\(w.bounds.size)", "\(w.keyboardLayoutGuide.layoutFrame)", "\(w.safeAreaInsets)", self.field.isFirstResponder ? 1 : 0, "\(self.field.inputAssistantItem.leadingBarButtonGroups.count)", wins)
    }
  }
}
