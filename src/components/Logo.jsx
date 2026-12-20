import { WORDMARK } from '../wordmark.js'

export function Mark() {
  return (
    <>
      <path className="l-body" fillRule="evenodd" d="M383 501 473 432V365H517V398L598 336 814 503 671 613H529V780H383ZM529 503V612L671 503Z" />
      <path className="l-accent" d="M602 622H755L919 817H743ZM464 455h17v16h-17zM490 455h16v16h-16zM464 478h17v17h-17zM490 478h16v17h-16z" />
    </>
  )
}

export function LogoRow() {
  return (
    <span className="logo">
      <svg viewBox="383 336 536 481" aria-hidden="true"><Mark /></svg>
      <svg viewBox="8 5 541 88" role="img" aria-label="Rollins Construction"><path className="l-body" fillRule="evenodd" d={WORDMARK} /></svg>
    </span>
  )
}
