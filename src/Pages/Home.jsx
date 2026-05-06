import React from 'react'
import { Link } from 'react-router-dom' 


function Home() {
  return (
   <>
  <div className='bg_all'>

  <div className="banner">
    <div className="container"></div>
  </div>
  {/**/}
  <div className="welcome">
    <div className="container">
      <div className="col-md-4 welcome-left">
        <h2>Your Perfect Wedding Starts Here.</h2>
      </div>
      <div className="col-md-7 welcome-right">
        {/* <h3>Proin ornare massa eu enim pretium efficitur.</h3> */}
        <p>
          Explore our curated collections of premium wedding attire and accessories. We bring together the latest trends and classic designs to ensure you look your absolute best when you say "I Do."
        </p>
      </div>
    </div>
  </div>
  {/**/}
  <div className="bride-grids">
    <div className="container">
      <div className="col-md-3 bride-grid">
        <div className="content-grid l-grids">
          <figure className="effect-bubba">
            <img src="https://manyavar.scene7.com/is/image/manyavar/Shop_the_occasion_Engagement_D_28-02-2026-12-06?wid=310&hei=360" alt="" />
            <figcaption>
              <h4>Nullam molestie </h4>
              <p>
                In sit amet sapien eros Integer in tincidunt labore et dolore
                magna aliqua
              </p>
            </figcaption>
          </figure>
          <div className="clearfix" />
          <h3>Products Dresses</h3>
        </div>
        <div className="content-grid l-grids">
          <figure className="effect-bubba">
            <img src="https://www.manyavar.com/on/demandware.static/-/Library-Sites-ManyavarSharedLibrary/default/dw9c4f1d97/Manyavar%20Images%20Sept/54818/Mohey%20Non-Apparel%20-%20Significance%20of%20Navratri%20Colours%20and%20Their%20Connection%20to%20the%20Goddesses_CT%20copy.jpg" alt="" />
            <figcaption>
              <h4>Nullam molestie </h4>
              <p>
                In sit amet sapien eros Integer in tincidunt labore et dolore
                magna aliqua
              </p>
            </figcaption>
          </figure>
          <div className="clearfix" />
          <h3>BridalParty &amp; Dresses</h3>
        </div>
      </div>
      <div className="col-md-3  bride-grid">
        <div className="content-grid l-grids">
          <img src="https://manyavar.scene7.com/is/image/manyavar/SB16047-416-RED1_12-06-2025-19-07:283x395?&dpr=on,2" alt="" />
          <h3>Bridesmaid Dresses</h3>
        </div>
      </div>
      <div className="col-md-3 bride-grid">
        <div className="content-grid l-grids">
          <figure className="effect-bubba">
            <img src="https://www.manyavar.com/on/demandware.static/-/Library-Sites-ManyavarSharedLibrary/default/dw3f58aab8/manyavar%20images%20m/50221/The%20Latest%20Wedding%20Trends%20What%E2%80%99s%20In%20and%20What%E2%80%99s%20Out_CT%20copy.jpg" alt="" />
            <figcaption>
              <h4>Nullam molestie </h4>
              <p>
                In sit amet sapien eros Integer in tincidunt labore et dolore
                magna aliqua
              </p>
            </figcaption>
          </figure>
          <div className="clearfix" />
          <h3>Products</h3>
        </div>
        <div className="content-grid l-grids">
          <figure className="effect-bubba">
            <img src="https://manyavar.scene7.com/is/image/manyavar/Shop_the_occasion_Wedding_D_28-02-2026-12-03?wid=310&hei=360" alt="" />
            <figcaption>
              <h4>Nullam molestie </h4>
              <p>
                In sit amet sapien eros Integer in tincidunt labore et dolore
                magna aliqua
              </p>
            </figcaption>
          </figure>
          <div className="clearfix" />
          <h3>Most Beautiful</h3>
        </div>
      </div>
    </div>
  </div>
</div>
</>

  )
}

export default Home