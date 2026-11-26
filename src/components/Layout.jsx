export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1>
          <span aria-hidden="true">🐶 </span>춤추는 강아지
        </h1>
        <p className="subtitle">멍멍이와 함께 신나게 흔들어요!</p>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <p>
          <kbd>Space</kbd> 재생/정지 · <kbd>←</kbd>
          <kbd>→</kbd> 춤 바꾸기 · <kbd>↑</kbd>
          <kbd>↓</kbd> 속도 · <kbd>T</kbd> 간식 주기
        </p>
      </footer>
    </div>
  )
}
