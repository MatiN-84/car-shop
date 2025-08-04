import { useRouter } from "next/router";
import styles from "./CarsList.module.css";
import Back from "../../public/icons/Back";
import Card from "../../modules/Card";

function CarsList({ data }) {
  const router = useRouter();

  const backHandler = () => {
    router.back();
  };

  return (
    <div className={styles.container}>
      {!(router.pathname === "/cars") ? (
        <div className={styles.back} onClick={backHandler}>
          <Back />
          <p>back</p>
        </div>
      ) : null}

      <div className={styles.cards}>
        {data.map((item) => (
          <Card key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}

export default CarsList;
