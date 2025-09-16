// Write your code here
import {Component} from 'react'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'
import MovieItem from '../MovieItem'

class MoviesSlider extends Component {
  render() {
    const settings = {
      dots: true,
      slidesToShow: 4,
      slidesToScroll: 1,
    }
    const {data} = this.props
    return (
      <div className="mainnn">
        <h1>Action Movies</h1>
        <div className="slider-container">
          <Slider {...settings}>
            {data
              .filter(each => each.categoryId === 'ACTION')
              .map(each => (
                <MovieItem key={each.id} data={each} />
              ))}
          </Slider>
        </div>
        <h1>Comedy Movies</h1>
        <div className="comedy-container">
          <Slider {...settings}>
            {data
              .filter(each => each.categoryId === 'COMEDY')
              .map(each => (
                <MovieItem key={each.id} data={each} />
              ))}
          </Slider>
        </div>
      </div>
    )
  }
}

export default MoviesSlider
