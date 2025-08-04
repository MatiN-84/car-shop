import React, { useState } from "react";
import carsData from "../../data/carsData";
import Search from "../../modules/Search.js";
function index() {

  return (
    <div>
      <Search />

      <div>
        {carsData.map((item) => (
          <p key={item.id}>{item.name}</p>
        ))}
      </div>
    </div>
  );
}

export default index;
