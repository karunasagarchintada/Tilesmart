import React from 'react'

const Header = () => {
  return (
    <div className='headerSection'>
      <div className='left'>
        <div className="title">
          <h2>TilesMart</h2>
        </div>
      </div>

      <div className='search'>
        <input type="text" placeholder="Search..." />
      </div>
      <div className='right'>
        <div className="signin">
          <button>Sign In/Sign up</button>
        </div>
      </div>
      <div className='centre'>
        <ul>
          <li>walltiles</li>
          <li>floor tiles</li>
          <li>outdoor tiles</li>
          <li>wooden tiles</li>
          <li>bathroom tiles</li>
        </ul>
      </div>
    </div>
  )
}

export default Header
