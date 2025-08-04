import { useRouter } from "next/router";
import React from "react";
import carsData from "../../data/carsData";
import CarDetails from "../../components/templates/CarDetails";
import Back from "../../public/icons/Back";
function car() {
  const router = useRouter();
  const id = router.query.car;
  const backHandler = () => {
    router.back();
  };
  const TheCar = carsData.find((item) => item.id === +id);
  console.log(TheCar);
  return (
    <div>
      <div  onClick={backHandler}>
        <Back />
        <p>back</p>
      </div>
      <CarDetails {...TheCar} />
    </div>
  );
}

export default car;
