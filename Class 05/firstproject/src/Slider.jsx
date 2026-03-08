import React from 'react'
import plant from './assets/img/download.jfif'

const Slider = () => {
  return (
    <>
    
    <div id="carouselExampleSlidesOnly" className="carousel slide" data-bs-ride="carousel">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={plant} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={plant} className="d-block w-100" style={{ height: '200px' }} alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={plant} className="d-block w-100" alt="..."/>
    </div>
  </div>
</div>
    
    
    </>
  )
}

export default Slider