import React from 'react'
import "./forgotpw.css"
import Beams from '@/components/Beams'
import { Link } from 'react-router-dom'

const ForgotPW = () => {
  return (
    <>
      <Beams />
      <div className="forgotpw-container">
        <div className="forgotpw-box">
          <div className="forgotpw-icon-wrap">
            <svg width="26" height="26" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="26" height="26" rx="7" fill="none"/>
              <path d="M20.1 13.93c-.22-.16-1.31-.39-1.31-2.01v-.39c0-2.69-2.24-4.87-5-4.87s-5 2.18-5 4.87v.39c0 1.62-1.09 1.85-1.31 2.01A.99.99 0 0 0 6 14.75c0 .55.45 1 1 1h12a1 1 0 0 0 .9-1.41.99.99 0 0 0-.8-.41ZM13 20a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2Z" fill="#222"/>
            </svg>
          </div>
          <div className="forgotpw-title">Forgot password?</div>
          <div className="forgotpw-desc">No worries, we'll send you reset instructions.</div>
          <form className="forgotpw-form">
            <label>Email</label>
            <input className="forgotpw-input" type="email" placeholder="Enter your email" />
            <button type="submit" className="forgotpw-btn">Reset password</button>
          </form>
          <Link to = "/login" className="forgotpw-back">&larr; Back to log in</Link>
        </div>
      </div>
    </>
  )
}

export default ForgotPW
