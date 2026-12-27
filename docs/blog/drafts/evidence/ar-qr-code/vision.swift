import Foundation
import Vision
import AppKit
for p in CommandLine.arguments.dropFirst() {
  guard let i = NSImage(contentsOfFile: p), let c = i.cgImage(forProposedRect: nil, context: nil, hints: nil) else { continue }
  let r = VNDetectBarcodesRequest(); r.symbologies = [.qr]
  try? VNImageRequestHandler(cgImage: c).perform([r])
  print((p as NSString).lastPathComponent, (r.results ?? []).compactMap { $0.payloadStringValue }.first ?? "-", separator: "\t")
}
