import { Link } from "react-router-dom";
import logo from "../assets/profile.jpg";
import logo1 from "../assets/banner.png";
import logo2 from "../assets/OIP.jpeg";
import logo3 from "../assets/5655441.jpg";
import logo4 from "../assets/1.jpg";
import "./sample.css";

function Sample() {
  return (
    <div>
      <div className="midddl-img-banner">
        <img src={logo1} alt="profile" />
      </div>
      <div className="middlebanner-main">
        <div className="middlebanner-main-1">
          <h1><b>Find Your Perfect Stay</b></h1>
          <div className="middlebanner-chid">
            <div className="banner-child">
              <label for="checkin">check-in</label>
              <input
                type="date"
                value={new Date().toISOString().split("T")[0]}
              />
            </div>
            <div className="banner-child">
              <label for="checkout">check-out</label>
              <input
                type="date"
                value={new Date().toISOString().split("T")[0]}
              />
            </div>
            <div className="banner-child">
              <label>Guests</label>
              <select id="guest">
                <option value="">Select guests</option>
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="5">5 Guests</option>
                <option value="6">6 Guests</option>
              </select>
            </div>
            <div className="banner-child">
              <button type="submit"><span>SearchRooms</span></button>
            </div>
          </div>

        </div>
      </div>
      <div className="choose-us-banner">
        <div className="choose-info">
          <h1><b>Why Choose The Grand Heaven</b></h1>
          <span>Experince the world class aminities and services designed to make your stay <br></br>unforgettable</span>
        </div>
        <div className="mid-chooseus-banner">
          <div className="icons-info-choose">
            <i className="fa-solid fa-wifi"></i>
            <h1><b>Free-wifi</b></h1>
            <span>High speed internet throughout the <br />property</span>
          </div>
          <div className="icons-info-choose">
            <i className="fa-solid fa-person-swimming"></i>
            <h1><b>Swimming Pool</b></h1>
            <span>outdoor infinity pool with city views</span>
          </div>
          <div className="icons-info-choose">
            <i className="fa-solid fa-car"></i>
            <h1><b>Valet Parking</b></h1>
            <span>complimentry Valet Parking Services</span>
          </div>
          <div className="icons-info-choose">
            <i className="fa-solid fa-utensils"></i>
            <h1><b>Fine Dining</b></h1>
            <span>Award winning restaurant and room Service <br></br>Service</span>
          </div>
        </div>
      </div>
      <div className="services-banner">
        <div className="services-info">
          <h1><b>Our Luxurious Rooms</b></h1>
          <span>Each room is thoughtfully designed to provide the ultimate comfort and <br />elegance</span>
        </div>
        <div className="cards-info-banner">
          <div className="cards-banner">
            <img src={logo2} alt="profile" />
            <h1>Executive Room</h1>
            <span>Lorem ipsum dolor sit amet consectetur adipisicing elit.<br /> Quasi deleniti totam ullam eius maiores fugiat.<br /> Enim quaerat qui totam deleniti fugit minima aperiam, <br />ducimus nesciunt eaque sit aliquam! Maxime, quis!</span><br />
            <div className="btn">
              <span>$299/night</span>
              <button type="submit">View Details</button>
            </div>
          </div>
          <div className="cards-banner">
            <img src={logo2} alt="profile" />
            <h1>Delux Room</h1>
            <span>Lorem ipsum dolor sit amet consectetur adipisicing elit.<br /> Quasi deleniti totam ullam eius maiores fugiat.<br /> Enim quaerat qui totam deleniti fugit minima aperiam, <br />ducimus nesciunt eaque sit aliquam! Maxime, quis!</span><br />
            <div className="btn">
              <span>$499/night</span>
              <button type="submit">View Details</button>
            </div>
          </div>
          <div className="cards-banner">
            <img src={logo2} alt="profile" />
            <h1>Presidental Suite</h1>
            <span>Lorem ipsum dolor sit amet consectetur adipisicing elit.<br /> Quasi deleniti totam ullam eius maiores fugiat.<br /> Enim quaerat qui totam deleniti fugit minima aperiam, <br />ducimus nesciunt eaque sit aliquam! Maxime, quis!</span><br />
            <div className="btn">
              <span>$699/night</span>
              <button type="submit">View Details</button>
            </div>
          </div>
        </div>
      </div>
      <div className="grand-haven-banner">
        <div className="grand-haven-child">
          <h1>About The Garden</h1><br />
          <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quibusdam dolorem numquam perferendis corrupti quia, <br />debitis doloremque ullam! Iste laboriosam optio, maiores itaque tempore et modi enim suscipit, repellat, consectetur<br /> inventore.</span><br />
          <article>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Unde minima doloremque hic est fugit vel ullam atque!<br />  Ullam debitis placeat,<br /> voluptas consequuntur alias repellat autem praesentium exercitationem incidunt possimus laudantium.</article>
          <button type="submit">know more about us</button>
        </div>
        <div className="grand-haven-child1">
          <img src={logo4} alt="profile" />
        </div>
      </div>
      <div className="clients-rating">
        <div className="clients-banner">
          <h1>What Our Guests Say</h1>
          <span>Read testinomilas from our valued guests</span>
        </div>
        <div className="tr1">
          <div className="clients-banner-card">
            <div className="profile-1">
              <img src={logo} alt="profile" />

              <div className="info">
                <span className="name">Sarah Johnson</span>
                <div className="rating">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star-half-stroke"></i>
                </div>
              </div>
            </div>
            <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit.<br /> Molestiae facere maxime quos temporibus incidunt.<br /> Consequatur ipsa, libero laudantium nulla, odit a asperiores<br /> aspernatur sit quod architecto,<br /> repellat itaque impedit fuga?</span>
          </div>
          <div className="clients-banner-card">
            <div className="profile-1">
              <img src={logo} alt="profile" />

              <div className="info">
                <span className="name">Sarah Johnson</span>
                <div className="rating">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star-half-stroke"></i>
                </div>
              </div>
            </div>
            <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit.<br /> Molestiae facere maxime quos temporibus incidunt.<br /> Consequatur ipsa, libero laudantium nulla, odit a asperiores<br /> aspernatur sit quod architecto,<br /> repellat itaque impedit fuga?</span>
          </div>
          <div className="clients-banner-card">
            <div className="profile-1">
              <img src={logo} alt="profile" />

              <div className="info">
                <span className="name">Sarah Johnson</span>
                <div className="rating">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star-half-stroke"></i>
                </div>
              </div>
            </div>
            <span>Lorem ipsum dolor sit amet, consectetur adipisicing elit.<br /> Molestiae facere maxime quos temporibus incidunt.<br /> Consequatur ipsa, libero laudantium nulla, odit a asperiores<br /> aspernatur sit quod architecto,<br /> repellat itaque impedit fuga?</span>
          </div>

        </div>
      </div>
      <div className="location-bannner">
        <div className="location-desc">
          <h1>Our Prime Location</h1>
          <span>located in heart of downtown, steps away from major attractions</span>
        </div>
        <div className="location-cards">
          <div className="first-loc-card">
            <i class="fa-solid fa-location-dot"></i>
            <h6>Interactive Map</h6>
            <span>123 Grand Avenue, Downtown District</span>
          </div>
          <div className="loc-info-1">
            <div className="s1">
              <i class="fa-solid fa-building"></i>
              <div>
                <h1>Buisness District</h1>
                <span>2 minutes walk to financial center and corporate offices</span>
              </div>
            </div>
            <div className="s1">
              <i class="fa-solid fa-bag-shopping"></i>
              <div>
                <h1>Buisness District</h1>
                <span>2 minutes walk to financial center and corporate offices</span>
              </div>
            </div>
            <div className="s1">
              <i class="fa-solid fa-plane"></i>
              <div>
                <h1>Buisness District</h1>
                <span>2 minutes walk to financial center and corporate offices</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sample;
