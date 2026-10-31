export default function VoiceSection() {
  return (
    <section
      className="py-20 md:py-28 px-6"
      style={{ backgroundColor: "#F0EDE8" }}
    >
      <div className="max-w-2xl mx-auto">

        {/* 見出し */}
        <p
          className="mb-10"
          style={{
            fontFamily: '"Shippori Mincho", serif',
            fontSize: "clamp(13px, 2.5vw, 15px)",
            color: "#6B5E52",
            letterSpacing: "0.12em",
            lineHeight: 1.8,
          }}
        >
          ブログでご紹介いただきました。
        </p>

        {/* カード */}
        <div
          style={{
            backgroundColor: "#FAF7F2",
            borderRadius: "4px",
            padding: "36px 36px 32px",
            borderLeft: "3px solid #1D3D1D",
          }}
        >
          {/* 出典 */}
          <p
            style={{
              fontFamily: '"Shippori Mincho", serif',
              fontSize: "12px",
              letterSpacing: "0.12em",
              color: "#6B5E52",
              marginBottom: "20px",
            }}
          >
            お客様のリアルな感想（Blog: TechTreck より）
          </p>

          {/* 引用文 */}
          <blockquote
            style={{
              fontFamily: '"Noto Serif JP", serif',
              fontSize: "clamp(13px, 2vw, 15px)",
              color: "#2C2418",
              letterSpacing: "0.06em",
              lineHeight: 2.1,
              margin: 0,
              marginBottom: "28px",
            }}
          >
            「natti Coffee のシグネチャーブレンド『NAPOLI BLEND』。深煎りならではの重厚なコクと芳醇なアロマがありながら、角のないまろやかな口どけが魅力です。自宅でのカフェタイムをワンランク格上げしてくれる本格的な味わいでした！」
          </blockquote>

          {/* リンク */}
          <a
            href="https://techtreck2025.com/natti-coffee-napoli-blend/"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: '"Shippori Mincho", serif',
              fontSize: "13px",
              color: "#1D3D1D",
              letterSpacing: "0.12em",
              textDecoration: "none",
              borderBottom: "1px solid #1D3D1D",
              paddingBottom: "2px",
            }}
          >
            ブログ記事を読む
          </a>
        </div>

      </div>
    </section>
  );
}
