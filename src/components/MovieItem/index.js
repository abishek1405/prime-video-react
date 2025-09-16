// Write your code here
import {Component} from 'react'
import {IoMdClose} from 'react-icons/io'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import ReactPlayer from 'react-player'

class MovieItem extends Component {
  render() {
    const {data} = this.props
    const {thumbnailUrl, videoUrl} = data
    return (
      <div className="movie-item">
        <Popup
          modal
          trigger={
            <button className="trigger-button" type="button">
              <img src={thumbnailUrl} className="movie-img" alt="thumbnail" />
            </button>
          }
        >
          {close => (
            <>
              <div className="close-container">
                <button
                  type="button"
                  className="close-button"
                  data-testid="closeButton"
                  onClick={() => close()}
                >
                  <IoMdClose />
                </button>
              </div>
              <div className="video-cotinaer">
                <ReactPlayer
                  url={videoUrl}
                  style={{
                    width: '100%',
                    height: '100%',
                  }}
                  controls
                />
              </div>
            </>
          )}
        </Popup>
      </div>
    )
  }
}

export default MovieItem
