import { useParams } from "react-router-dom"

function Lander () {
const { area } = useParams();
    return(
    <>
    <h2>{area}</h2>
    </>)
}
export default Lander