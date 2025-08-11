import './Search.css'
const Search = () =>{
    return(
        <div className="searches">
            <div className="location">
                <input className="loc" type="text" placeholder="Enter your delivery location" />
            </div>
            <div className="restaurant">
                <input className="res" type="text" placeholder="search for restaurant, item or more" />
            </div>

        </div>
    )
}

export default Search