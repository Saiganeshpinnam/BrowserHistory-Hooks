import {useState} from 'react'

import HistoryItem from '../HistoryItem'

import './index.css'

const initialHistoryList = [
  {
    id: 0,
    timeAccessed: '07:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/instagram-img.png',
    title: 'Instagram',
    domainUrl: 'instagram.com',
  },
  {
    id: 1,
    timeAccessed: '05:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/twitter-img.png',
    title: 'Twitter. It’s what’s happening / Twitter',
    domainUrl: 'twitter.com',
  },
  {
    id: 2,
    timeAccessed: '04:35 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/facebook-img.png',
    title: 'Facebook – log in or sign up',
    domainUrl: 'facebook.com',
  },
  {
    id: 3,
    timeAccessed: '04:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/linkedin-img.png',
    title: 'LinkedIn: Log In or Sign Up',
    domainUrl: 'linkedin.com',
  },
  {
    id: 4,
    timeAccessed: '04:00 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/hashnode-img.png',
    title: 'Hashnode: Everything you need to start blogging as a developer!',
    domainUrl: 'hashnode.com',
  },
  {
    id: 5,
    timeAccessed: '03:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/github-img.png',
    title: 'GitHub: Where the world builds software · GitHub',
    domainUrl: 'github.com',
  },

  {
    id: 6,
    timeAccessed: '02:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/react-img.png',
    title: 'React – A JavaScript library for building user interfaces',
    domainUrl: 'reactjs.org',
  },
  {
    id: 7,
    timeAccessed: '01:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/stackoverflow-img.png',
    title: 'Stack Overflow - Where Developers Learn, Share, & Build Careers',
    domainUrl: 'stackoverflow.com',
  },

  {
    id: 8,
    timeAccessed: '09:25 AM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/gmail-img.png',
    title: 'Gmail',
    domainUrl: 'mail.google.com',
  },
  {
    id: 9,
    timeAccessed: '09:00 AM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/google-img.png',
    title: 'Google',
    domainUrl: 'google.com',
  },
]

const History = () => {
  const [historyList, setHistoryList] = useState(initialHistoryList)
  const [searchInput, setSearchInput] = useState('')

  const deleteHistoryItem = id => {
    const updatedHistoryList = historyList.filter(
      eachHistoryItem => eachHistoryItem.id !== id,
    )
    setHistoryList(updatedHistoryList)
  }

  const renderEmptyView = () => (
    <div className="empty-view">
      <p className="no-history">There is no history to show</p>
    </div>
  )

  const renderHistoryList = () => {
    const searchResults = historyList.filter(eachHistoryItem =>
      eachHistoryItem.title.toLowerCase().includes(searchInput.toLowerCase()),
    )

    return searchResults.length === 0 ? (
      renderEmptyView()
    ) : (
      <div className="history-list-container">
        <div className="history-list-responsive-container">
          <ul className="history-list">
            {searchResults.map(eachHistoryItem => (
              <HistoryItem
                key={eachHistoryItem.id}
                historyDetails={eachHistoryItem}
                deleteHistoryItem={deleteHistoryItem}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }

  const onChangeSearchInput = event => {
    setSearchInput(event.target.value)
  }

  const renderHeader = () => {
    return (
      <div className="nav-header">
        <div className="nav-header-responsive-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/history-website-logo-img.png"
            alt="app logo"
            className="app-logo"
          />
          <div className="search-input-container">
            <div className="search-image-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/search-img.png"
                alt="search"
                className="search-image"
              />
            </div>
            <input
              type="search"
              placeholder="Search history"
              value={searchInput}
              onChange={onChangeSearchInput}
              className="search-input"
            />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="history-container">
      {renderHeader()}
      {renderHistoryList()}
    </div>
  )
}

export default History
