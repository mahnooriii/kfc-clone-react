import React from 'react'
import '../careers/Careers.css'
import video from '../../../assets/kfc_video.mp4'
import believe from '../../../assets/believe.jpg'
import thank from '../../../assets/thank.jpeg'
import rest from '../../../assets/rest.jpg'
import run from '../../../assets/run.webp'
import how from '../../../assets/how.jpg'
import teamwork from '../../../assets/teamwork.webp'




function Careers() {
  return (
    <div>

        <video className="video" width="950" height="500" controls>
    <source src={video} type="video/mp4"/>
</video>



 <section className="values-section">
    <h1>Our Values</h1>
    <div className="values-grid">
      <div className="value-box">
        <img src={believe} alt="Believe in All People" />
        <h2>Believe in All People</h2>
        <p>We trust each other and believe everyone can be their best self here. Our generous nature shines through everything we do.</p>
      </div>

      <div className="value-box">
        <img src={thank} alt="Recognize" />
        <h2>Recognize</h2>
        <p>We look for ways to recognize our people for their courage and celebrate all achievements – big and small. We never forget to have fun doing it!</p>
      </div>
      <div className="value-box">
        <img src={rest} alt="Run Great Restaurants" />
        <h2>Run Great Restaurants</h2>
        <p>We are passionate about our food and take pride in creating a great experience for our guests. We do things the right way, even when no one is looking.</p>
      </div>
      <div className="value-box">
        <img src={run} alt="Go for Breakthrough" />
        <h2>Go for Breakthrough</h2>
        <p>We always strive to do and be our best. We work with a sense of urgency and ownership in our brand. We take smart risks to achieve amazing results!</p>
      </div>
      <div className="value-box">
        <img src={how} alt="Build Know How" />
        <h2>Build Know How</h2>
        <p>We always seek to learn more and share our know how with others. Everyone can grow here.</p>
      </div>
      <div className="value-box">
        <img src={teamwork} alt="Work as a Team" />
        <h2>Work as a Team</h2>
        <p>We help and support each other to grow and achieve more. We benefit from healthy debate to get the best outcomes. We win together as the KFC family!</p>
      </div>
    </div>
  </section>


    <div className="container">
        <h1>Careers</h1>

        <div className="section-title">
            <i class="fas fa-user"></i>
            <span>Personnel Info</span>
        </div>

        <form className="form-grid">
            
            <div className="form-group">
                <label>FULL NAME *</label>
                <input type="text" placeholder="Enter your full name"/>
            </div>
            <div className="form-group">
                <label>Date of Birth *</label>
                <input type="date"/>
            </div>

            
            <div className="form-group">
                <label>Country of Birth *</label>
                <input type="text" placeholder="Country of Birth"/>
            </div>
            <div className="form-group">
                <label>City of Birth *</label>
                <input type="text" placeholder="City of Birth"/>
            </div>

            <div className="form-group">
                <label>CNIC *</label>
                <input type="text" placeholder="CNIC"/>
            </div>
            <div className="form-group">
                <label>CNIC Expiry Date *</label>
                <input type="date"/>
            </div>

            <div className="form-group">
                <label>Marital Status *</label>
                <select>
                    <option value="">Select</option>
                    <option>Single</option>
                    <option>Married</option>
                    <option>Divorced</option>
                </select>
            </div>
            <div className="form-group">
                <label>Gender *</label>
                <select>
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>
            </div>

            
            <div className="form-group">
                <label>Religion *</label>
                <input type="text" placeholder="Religion"/>
            </div>
            <div className="form-group">
                <label>Disability *</label>
                <input type="text" placeholder="Disability"/>
            </div>
        </form>
    </div>
    <div className="container">

        <div className="section-title">
            <i className="fas fa-map-marker-alt"></i>
            <span>Address</span>
        </div>

        <form className="form-grid">
            <div className="form-group">
                <label>Phone Number (3XXXXXXXXX)*</label>
                <input type="text" placeholder="+92"/>
            </div>
            <div className="form-group">
                <label>Address *</label>
                <input type="text" placeholder="Enter your address"/>
            </div>
            <div className="form-group">
                <label>Country *</label>
                <input type="text" placeholder="Country"/>
            </div>
            <div className="form-group">
                <label>State/Province *</label>
                <input type="text" placeholder="State or Province"/>
            </div>
            <div className="form-group">
                <label>City *</label>
                <input type="text" placeholder="City"/>
            </div>
        </form>

        <div className="section-title">
            <i className="fas fa-briefcase"></i>
            <span>Job Posting</span>
        </div>

        <form classn="form-grid">
            <div class="form-group">
                <label>How were you referred to us? *</label>
                <input type="text" placeholder="e.g., Friend, Social Media"/>
            </div>
            <div className="form-group">
                <label>City Applying For *</label>
                <input type="text" placeholder="Enter city name"/>
            </div>
            <div className="form-group">
                <label>Position You are Applying For *</label>
                <input type="text" placeholder="e.g., Sales Associate"/>
            </div>
            <div className="form-group">
                <label>Type of Shift (Only for instore) *</label>
                <input type="text" placeholder="Full-time / Part-time"/>
            </div>
            <div className="form-group">
                <label>Type of Employment (Only for instore) *</label>
                <input type="text" placeholder="Permanent / Temporary"/>
            </div>
        </form>
    </div>


    <div className="agreement-container">
        <h2>Applicant agreement</h2>

        <p>
            I certify that all information provided in this application is true and complete. I understand that any
            false information or omission may disqualify me from further consideration for employment and may result in
            my dismissal If discovered at a later date. I authorize and agree to cooperate in a thorough investigation
            of all statements made herein and other matters relating to my background and qualification. I understand
            that any investigation conducted may include a request for employment, educational and criminal history. I
            authorize any person, school, current and former employer, consumer reporting agency and any other
            organization or agency to provide information relevant to such investigation and I hereby release all
            persons and corporations requesting or supplying information pursuant to such investigation from all
            liability or responsibility to me for doing so. I understand that I have the right to make a written request
            within a reasonable period of time for complete disclosure of the nature and scope of any investigation. I
            further authorize any physician or hospital to release any information which may be necessary to determine
            my ability to perform the job for which I am being considered or any future job in the event that I am
            hired. I UNDERSTAND THAT THIS APPLICATION OR SUBSEQUENT EMPLOYMENT DOES NOT CREATE A CONTRACT OF EMPLOYMENT NOR
            GUARANTEE EMPLOYMENT FOR ANY DEFINITE PERIOD OF TIME.
        </p>

        <div className="checkbox-row">
            <input type="checkbox" id="signup"/>
            <label for="signup">Sign up now to avail exclusive rewards & discounts</label>
        </div>

        <div className="button-row">
            <button type="submit">APPLY</button>
        </div>
    </div>
      


    </div>
  )
}

export default Careers
