

function Food(){

    const food1 = "Orange";
    const food2 = "Banana";





    return(
        <ul>
            <li>Apple</li>
            <li>{food1} </li>
            <li>{food2.toUpperCase()}</li>
            <li>yummy</li>
        </ul>

    ); // entering JS code needs to be inside {} but outside of return statement no need
}

export default Food