/**
 * Figma light-ray background shared by Story (bg group 1:10819) and Affiliate
 * (1:11216): nine narrow rects rotated 0.44187 rad (25.32°), each a vertical
 * #FF8A3D gradient (alpha 0.12–0.28 at top -> 0 at bottom along the rect),
 * layer-blurred 20–120. Sizes/positions below are the rects' pre-rotation
 * geometry solved from their Figma bounding boxes + rotation (using the bbox
 * as the element size and rotating again double-transforms into wide glow
 * blocks). The exported SVG dissolved the beams into faint blobs (blur
 * filters at ~half beam width), so they are rebuilt in CSS.
 */
const BEAMS = [
  { left: "10.4%", top: "-32.4%", width: "4.4%", height: "119.5%", alpha: 0.2, blur: 40 },
  { left: "17.3%", top: "-27.3%", width: "4.4%", height: "119.5%", alpha: 0.18, blur: 40 },
  { left: "24.3%", top: "-25.3%", width: "4.4%", height: "119.5%", alpha: 0.2, blur: 40 },
  { left: "33.7%", top: "-33.8%", width: "1.7%", height: "119.5%", alpha: 0.12, blur: 10 },
  { left: "37.6%", top: "-69.8%", width: "8.7%", height: "164.5%", alpha: 0.26, blur: 50 },
  { left: "47%", top: "-31.3%", width: "16.3%", height: "119.5%", alpha: 0.14, blur: 60 },
  { left: "69.1%", top: "-41.1%", width: "7.6%", height: "119.5%", alpha: 0.24, blur: 40 },
  { left: "78.8%", top: "-33.2%", width: "2.6%", height: "119.5%", alpha: 0.28, blur: 20 },
  { left: "82.7%", top: "-19.3%", width: "7.9%", height: "109.9%", alpha: 0.24, blur: 40 },
];

export function RaysBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {BEAMS.map((beam) => (
        <div
          key={beam.left}
          className="absolute rotate-[25.32deg]"
          style={{
            left: beam.left,
            width: beam.width,
            top: beam.top,
            height: beam.height,
            background: `linear-gradient(to bottom, rgb(255 138 61 / ${beam.alpha}), transparent)`,
            filter: `blur(${beam.blur}px)`,
          }}
        />
      ))}
    </div>
  );
}
