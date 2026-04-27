import React from 'react'
import Header from '../Header/Header'
import ExploreMenu from '../ExploreMenu/ExploreMenu'
import BestSeller from '../BestSeller/BestSeller'
import TopDeals from '../TopDeals/TopDeals'
import FourCards from '../FourCards/FourCards'
const Home = () => {
  return (
    <div>
      
      <Header/>
      <ExploreMenu/>
      <BestSeller/>
      <TopDeals/>
      <FourCards/>
    </div>
  )
}

export default Home
