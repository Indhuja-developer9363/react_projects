import PropTypes from 'prop-types'

function Course(props){

    if(props.show == true){
    return(
        <div className="card">
          <img src={props.image} alt="" />
          <h1>{props.name}</h1>
          <p>{props.para}</p>
          <p>{props.price}</p>
          <span>{props.rating}</span>
          <button>Buy</button>
        </div>
    )
}
else{
    return(
        <div className="card">Course not available</div>
    )
}
}

Course.propTypes = {
    name : PropTypes.string,
    rating : PropTypes.number,
    show : PropTypes.bool
}

//Course.defaultProps = {
   // name:"Detail Fullstack",
    //price:"1999",
    //image:anime1
//}

export default Course