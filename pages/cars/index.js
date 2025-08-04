import React, { useState } from "react";
import carsData from "../../data/carsData";
import Search from "../../modules/Search.js";
import Categories from "../../modules/Categories.js";
import CarsList from "../../components/templates/CarsList.js";
function index() {

  return (
    <div>
      <Search />
      <Categories/>

      <div>
        <CarsList data={carsData}/>
      </div>
    </div>
  );
}

export default index;
