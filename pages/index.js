import { useRouter } from "next/router";
import { useEffect } from "react";

function Index() {
  const router = useRouter()
  useEffect(()=> {
    router.replace("/cars")
  },[])
  return null
}

export default Index;
