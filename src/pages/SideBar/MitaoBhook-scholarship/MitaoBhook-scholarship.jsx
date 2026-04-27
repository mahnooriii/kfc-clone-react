import React from 'react'
import '../MitaoBhook-scholarship/MitaoBhookScholarship.css'
import kfcScholarship from '../../../assets/kfc-scholarship.png'
import education from '../../../assets/education.png'
import diversity from '../../../assets/diversity.png'
import inclusion from '../../../assets/inclusion.png'
import bucket_img from '../../../assets/bucket_img.png'

function MitaoBhookScholarship() {
  return (
    <div>
      
       <div class="img-container">
        <img src={kfcScholarship} alt="KFC Mitao Bhook"/>
    </div>

    
        <div class="speech-bubble">
            <h1>
                READY TO FULFIL<br />
                YOUR EDUCATION <br />
                <span>DREAMS?</span>
            </h1>
        </div>

        <div class="content">
            <p>
                KFC PAKISTANS MITAO BHOOK PLATFORM IS PROVIDING 120+ HIGHER <br />
                EDUCATION SCHOLARSHIPS TO DESERVING STUDENTS ACROSS ALL HEC <br />
                RECOGNISED INSTITUTES IN PAKISTAN. THIS IS DONE IN COLLABORATION WITH <br />
                THE ORANGE TREE FOUNDATION, AN EDUCATION ADVOCATE WORKING TO <br />
                FURTHER EDUCATION IN THE COUNTRY.
            </p>
            <br/>
            <br/>
            <br/>
            <p>
                HIGHER EDUCATION GIVES YOU, THE PAKISTANI YOUTH, AN OPPORTUNITY TO<br />
                SUCCEED IN TODAY'S GLOBAL ECONOMY AND KFC PAKISTAN IS EXCITED TO<br />
                ENABLED THE DREAMS OF HUNDREDS OF PAKISTANI SCHOLARS EMBARKING ON<br />
                THIS JOURNEY.
            </p>
        </div>
        <div class="top-section">
            <div class="box">
                <img src={education} alt="Education" />
            </div>
            <div class="box">
                <img src={diversity} alt="Diversity" />
            </div>
            <div class="box">
                <img src={inclusion} alt="Inclusion" />
            </div>
        </div>

        <div class="bucket-section">
            <img src={bucket_img} alt="KFC Bucket" class="bucket" />
            <button class="apply-btn">Apply Now</button>
        </div>
        <br/>

          <section class="scholar-section">
            <div class="header">
                ELIGIBLITY CRITERIA
            </div>

            
            <div class="contents">

                        <p><h2><strong>Applicant must be a resident of Pakistan.</strong></h2></p>
                
                        <p><strong>Students need securing admission at institution  as per admission policy and be enrolled in undergraduate (4
                                    years) programs.
                                   </strong></p>
    
                        <p><strong>Students in financial need who are already enrolled in participating institutions are also eligible to apply.</strong></p>
                           
                        <p><strong>Students in financial need who are already enrolled in participating institutions are  also eligible to apply.</strong></p>
                          
                        <button class="apply-btn">Apply Now</button>
            </div>
        </section>
<br/>
        <section class="scholarship-section">
            <div class="header">
                FIELDS SUPPORTED FOR THE SCHOLARSHIP
            </div>
            <div class="content">
                <p><strong>Business, Engineering, Medical, IT, Mathematics, Physical Sciences, Education and
                        More</strong></p>

                <p><strong>Please note</strong></p>
                <p><strong>scholarships are provided yearly and renewal for existing students
                        will be contingent on the academic committee’s discretion every year.</strong></p>

                <p><strong>Complete policy document available here.</strong></p>

                <button class="apply-btn">Apply Now</button>
            </div>
        </section>




    </div>
  )
}

export default MitaoBhookScholarship
