const cakes = [
  {
    name: "生ショートケーキ",
    price: "¥6,600",
    taxPrice: "¥7,128",
    src: "/images/christmas-cakes/nama-short.jpg",
  },
  {
    name: "冷凍ショートケーキ",
    price: "¥4,950",
    taxPrice: "¥5,346",
    src: "/images/christmas-cakes/frozen-short.jpg",
  },
  {
    name: "冷凍Xmasカッサータ",
    price: "¥5,300",
    taxPrice: "¥5,724",
    src: "/images/christmas-cakes/frozen-cassata.jpg",
  },
  {
    name: "冷凍ミニケーキアソート",
    price: "¥2,970",
    taxPrice: "¥3,207",
    src: "/images/christmas-cakes/frozen-mini.jpg",
  },
];

export default function ChristmasCakeSection() {
  const now = new Date();
  const end = new Date("2026-12-16T23:59:59");
  if (now > end) return null;

  return (
    <section
      id="christmas-cake"
      style={{
        backgroundColor: "#FAF7F2",
        padding: "72px 32px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* 左右の雪の結晶装飾 */}
      {[
        { top: "16%", left: "3%",  size: "11px" },
        { top: "44%", left: "2%",  size: "7px"  },
        { top: "72%", left: "4%",  size: "9px"  },
        { top: "24%", right: "3%", size: "9px"  },
        { top: "56%", right: "2%", size: "12px" },
        { top: "80%", right: "4%", size: "7px"  },
      ].map((s, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            position: "absolute",
            top: s.top,
            left: "left" in s ? s.left : undefined,
            right: "right" in s ? s.right : undefined,
            fontSize: s.size,
            color: "#1D3D1D",
            opacity: 0.18,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          ❄
        </span>
      ))}

      <div
        style={{
          maxWidth: "640px",
          margin: "0 auto",
          position: "relative",
        }}
      >
        {/* 上段：横線＋ラベル＋横線 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          <div style={{ flex: 1, height: "1px", backgroundColor: "#C8C0B8" }} />
          <span
            style={{
              fontFamily: "Josefin Sans, sans-serif",
              fontSize: "9px",
              letterSpacing: "0.36em",
              color: "#9A8E82",
              textTransform: "uppercase",
              whiteSpace: "nowrap",
            }}
          >
            ❄ &nbsp;Christmas Cake 2026&nbsp; ❄
          </span>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#C8C0B8" }} />
        </div>

        {/* メインコンテンツ：左右レイアウト（PC）、縦積み（SP） */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1px 1fr",
            gap: "0 32px",
            alignItems: "center",
          }}
          className="xmas-grid"
        >
          {/* 左：タイトルとコピー */}
          <div>
            <h2
              style={{
                fontFamily: '"Shippori Mincho", serif',
                fontSize: "clamp(26px, 5vw, 36px)",
                fontWeight: 400,
                color: "#1D3D1D",
                letterSpacing: "0.1em",
                lineHeight: 1.6,
                marginBottom: "16px",
              }}
            >
              クリスマス
              <br />
              ケーキ
            </h2>
            <p
              style={{
                fontFamily: '"Shippori Mincho", serif',
                fontSize: "12px",
                color: "#7A6E62",
                letterSpacing: "0.14em",
                lineHeight: 2,
              }}
            >
              今年もご予約を承ります。
              <br />
              ご予約受付は12月16日まで。
            </p>
          </div>

          {/* 縦線 */}
          <div style={{ backgroundColor: "#D8D0C8", height: "100%", minHeight: "120px" }} />

          {/* 右：早割 */}
          <div style={{ textAlign: "center" }}>
            <p
              style={{
                fontFamily: '"Shippori Mincho", serif',
                fontSize: "11px",
                color: "#9A8E82",
                letterSpacing: "0.2em",
                marginBottom: "8px",
              }}
            >
              11月中のご予約
            </p>
            <p
              style={{
                fontFamily: "Josefin Sans, sans-serif",
                fontSize: "clamp(48px, 10vw, 68px)",
                fontWeight: 300,
                color: "#1D3D1D",
                letterSpacing: "-0.02em",
                lineHeight: 1,
                marginBottom: "4px",
              }}
            >
              10
              <span
                style={{
                  fontSize: "0.4em",
                  letterSpacing: "0.06em",
                  fontWeight: 300,
                }}
              >
                % off
              </span>
            </p>
            <p
              style={{
                fontFamily: '"Shippori Mincho", serif',
                fontSize: "10px",
                color: "#B0A898",
                letterSpacing: "0.16em",
              }}
            >
              早割価格にてご案内
            </p>
          </div>
        </div>

        {/* ケーキラインナップ */}
        <div
          style={{
            marginTop: "48px",
          }}
        >
          <p
            style={{
              fontFamily: '"Shippori Mincho", serif',
              fontSize: "11px",
              color: "#9A8E82",
              letterSpacing: "0.28em",
              textAlign: "center",
              marginBottom: "24px",
              textTransform: "uppercase",
            }}
          >
            Line Up
          </p>
          <div
            className="xmas-lineup"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: "16px",
            }}
          >
            {cakes.map((cake) => (
              <div key={cake.name} style={{ textAlign: "center" }}>
                {/* 画像エリア */}
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "1 / 1",
                    backgroundColor: "#EDE8E2",
                    borderRadius: "8px",
                    marginBottom: "10px",
                    overflow: "hidden",
                    position: "relative",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={cake.src}
                    alt={cake.name}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
                <p
                  style={{
                    fontFamily: '"Shippori Mincho", serif',
                    fontSize: "12px",
                    color: "#1D3D1D",
                    letterSpacing: "0.08em",
                    lineHeight: 1.6,
                    marginBottom: "4px",
                  }}
                >
                  {cake.name}
                </p>
                <p
                  style={{
                    fontFamily: '"Shippori Mincho", serif',
                    fontSize: "13px",
                    color: "#3A3028",
                    letterSpacing: "0.04em",
                    fontWeight: 500,
                  }}
                >
                  {cake.price}
                  <span
                    style={{
                      fontSize: "10px",
                      color: "#9A8E82",
                      fontWeight: 400,
                      marginLeft: "4px",
                    }}
                  >
                    （税込{cake.taxPrice}）
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 下段 */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginTop: "40px",
          }}
        >
          <div style={{ flex: 1, height: "1px", backgroundColor: "#D8D0C8" }} />
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdKya-1gezR-WoosXgft-n6oz6iKWw1djjsN1bcPGfZPhMIlQ/viewform?usp=sharing&ouid=100258239287721595726"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: '"Shippori Mincho", serif',
              fontSize: "12px",
              color: "#1D3D1D",
              letterSpacing: "0.2em",
              textDecoration: "none",
              borderBottom: "1px solid #1D3D1D",
              paddingBottom: "2px",
              whiteSpace: "nowrap",
            }}
          >
            ご予約はこちら
          </a>
          <div style={{ flex: 1, height: "1px", backgroundColor: "#D8D0C8" }} />
        </div>

      </div>

      <style>{`
        @media (max-width: 540px) {
          .xmas-grid {
            grid-template-columns: 1fr !important;
            gap: 28px 0 !important;
          }
          .xmas-grid > div:nth-child(2) {
            display: none;
          }
          .xmas-grid > div:last-child {
            text-align: left !important;
          }
          .xmas-lineup {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 14px !important;
          }
        }
      `}</style>
    </section>
  );
}
