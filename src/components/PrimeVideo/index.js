// Write your code here
import {Component} from 'react'
import MoviesSlider from '../MoviesSlider'

class PrimeVideo extends Component {
  render() {
    const {moviesList} = this.props
    return (
      <div className="main">
        <img
          src="https://assets.ccbp.in/frontend/react-js/prime-video-img.png"
          className="img"
          alt="prime video"
        />
        <MoviesSlider data={moviesList} />
      </div>
    )
  }
}

export default PrimeVideo
