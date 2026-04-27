import React from 'react'
import '../AboutUs/AboutUs.css'
import mitaobhook from '../../../assets/images/mitaobhook.png'
import buck from '../../../assets/images/buck.png'
import facts from '../../../assets/images/facts.png'
import lea from '../../../assets/images/lea.jpg'
import deaf from '../../../assets/images/Deaf-Reach-logo.png'
import orange from '../../../assets/images/orange.png'
import tegc from '../../../assets/images/tegc.png'




function AboutUs() {
  return (
    <div>
         <div class="section">
        <div class="top-content">
          <div class="top-text">
            <p>
              KFC entered Pakistan in 1997 and since then, it’s been a journey full of excitement and Finger
              Lickin’ goodness! The first KFC restaurant opened in Pakistan opened in Gulshan Iqbal, Karachi
              and now our Finger Lickin’ Chicken is available in 37 cities with over 128 restaurants! Being the
              most loved fast food chain in Pakistan, KFC leaves no stone unturned to provide its customers
              the most delicious chicken and an excellent dining experience.
            </p>
          </div>
          <div class="highlight-box">
           <p> WE PRIDE OURSELVES ON USING QUALITY HALAL CHICKEN AND <br/>
            LOCAL INGREDIENTS FROM TRUSTED SUPPLIERS</p>
          </div>
        
    
        <div class="history-section">
          <div class="history-img">
            <img src="https://www.kfcpakistan.com/static/media/history-img.599c12141403abf0beb5.png" alt="Colonel Sanders"/>
          </div>
          <div class="history-text">
            <h2>History</h2>
            <p>
              It all started with Colonel Harland Sanders, the man who convinced the world by saying “We do chicken right!”
              Sanders took a great deal of time perfecting his iconic secret recipe of 11 herbs and spices, a legacy he’s
              brought to the world through KFC’s 10,000+ restaurants. Starting from outside of his gas station in Korbin,
              Kentucky to being a globally recognized face, we owe our success to the Colonel’s hard work and passion for
              sharing his love for chicken with the world!
            </p>
          </div>
        </div>
        </div>
        
        <div class="Best-chicken">
          <h3>The Story of World’s Best Chicken</h3>
          <img src={buck} alt="buckets"/>
        </div>

        <div class="Facts">
          <h3>Fast Facts about KFC Pakistan</h3>
          <img src={facts} alt="facts"/>
        </div>

        <div class="bhook">
          <img src={mitaobhook} alt="mitaobhook"/>
          <p>is KFC’s pledge to give back to society. Over the years we have made it our mission to spread the message of hope, bringing positive change in the lives of people and providing better living standards. Mitao Bhook strengthens the community on the pillars of Education, Inclusion & Diversity.</p>
        </div>

        <div class="cardi-container">
          <div class="cardi">
      <img src={lea} alt="lea" class="explore"/>
      <p>Adopted 6 TCF schools since 2014 in Gadaap West, Muzaffargarh, Faisalabad, and Quetta, educating 1700+ students</p>
    </div>
          <div class="cardi">
      <img src={deaf} alt="deaf" class="explore"/>
      <p>Proudly running the Deaf Reach KFC Campus and providing education and training to 340 deaf students</p>
    </div>
          <div class="cardi">
      <img src={orange} alt="orange" class="explore"/>
      <p>Sponsoring higher education of 200+ students across HEC recognized universities in Pakistan</p>
    </div>
          <div class="cardi">
      <img src={tegc} alt="tegc" class="explore"/>
      <p> Supporting TEGS – KFC Campus to provide quality education to students in Lahore</p>
    </div>
        </div>
      </div>
    

      
    </div>
  )
}

export default AboutUs
