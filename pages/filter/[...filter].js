import { useRouter } from 'next/router'
import React from 'react'
import CarsList from '../../components/templates/CarsList';
import carsData from "../../data/carsData";
function filter() {
    const router = useRouter();
    const [min , max] = router.asPath.split("/").filter(item=> item!=="").slice(1,3)
    const searchedProducts = carsData.filter(item=> item.price>min&& item.price<max)
  return (
    <div>
      <CarsList data={searchedProducts}/>
    </div>
  )
}

export default filter